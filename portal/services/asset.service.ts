import "server-only"

import { createClient } from "@/lib/supabase/server"
import type {
  AssetFormInput,
  AssignmentInput,
  CloseAssignmentInput,
  CloseMaintenanceInput,
  MaintenanceInput,
  OperationPlacementInput,
  OperationRemovalInput,
  RetireAssetInput,
} from "@/schemas/asset"
import type {
  Asset,
  AssetAssignment,
  AssetCatalogItem,
  AssetCatalogs,
  AssetExpedientData,
  AssetHistoryEvent,
  AssetMaintenance,
} from "@/types/asset"
import type { Tables } from "@/types/database"

type AreaRow = Tables<"areas">
type AssetRow = Tables<"assets">
type AssetTypeRow = Tables<"asset_types">
type LocationRow = Tables<"locations">
type PersonRow = Tables<"people">
type ProfileRow = Tables<"profiles">
type ProviderRow = Tables<"providers">

function assertResult(error: { message: string } | null) {
  if (error) {
    throw new Error(error.message)
  }
}

function toCatalog(rows: readonly { id: string; name: string }[]): AssetCatalogItem[] {
  return rows.map(({ id, name }) => ({ id, name }))
}

async function getReferenceData(providerId?: string | null, includeInactiveProviders = false) {
  const supabase = await createClient()
  let providersQuery = supabase.from("providers").select("*").order("name")
  if (!includeInactiveProviders) {
    providersQuery = providerId
      ? providersQuery.or(`active.eq.true,id.eq.${providerId}`)
      : providersQuery.eq("active", true)
  }
  const [typesResult, locationsResult, areasResult, providersResult, peopleResult] = await Promise.all([
    supabase.from("asset_types").select("*").eq("active", true).order("name"),
    supabase.from("locations").select("*").eq("active", true).order("name"),
    supabase.from("areas").select("*").eq("active", true).order("name"),
    providersQuery,
    supabase.from("people").select("*").eq("active", true).order("full_name"),
  ])

  ;[typesResult, locationsResult, areasResult, providersResult, peopleResult].forEach((result) => {
    assertResult(result.error)
  })

  return {
    types: (typesResult.data ?? []) as AssetTypeRow[],
    locations: (locationsResult.data ?? []) as LocationRow[],
    areas: (areasResult.data ?? []) as AreaRow[],
    providers: (providersResult.data ?? []) as ProviderRow[],
    people: (peopleResult.data ?? []) as PersonRow[],
  }
}

async function hydrateAssets(rows: readonly AssetRow[]): Promise<Asset[]> {
  const supabase = await createClient()
  const references = await getReferenceData(null, true)
  const assignmentsResult = await supabase
    .from("asset_assignments")
    .select("*")
    .eq("status", "active")

  assertResult(assignmentsResult.error)

  const types = new Map(references.types.map((item) => [item.id, item.name]))
  const locations = new Map(references.locations.map((item) => [item.id, item.name]))
  const areas = new Map(references.areas.map((item) => [item.id, item.name]))
  const providers = new Map(references.providers.map((item) => [item.id, item.name]))
  const people = new Map(references.people.map((item) => [item.id, item.full_name]))
  const assignments = new Map(
    (assignmentsResult.data ?? []).map((item) => [item.asset_id, item])
  )

  return rows.map((row) => {
    const assignment = assignments.get(row.id)
    return {
      id: row.id,
      code: row.inventory_number,
      name: row.name,
      typeId: row.asset_type_id,
      type: types.get(row.asset_type_id) ?? "Otro",
      brand: row.brand,
      model: row.model,
      serialNumber: row.serial_number,
      status: row.status,
      locationId: row.location_id,
      location: row.location_id ? locations.get(row.location_id) ?? "Sin ubicación" : "Sin ubicación",
      areaId: row.area_id,
      area: row.area_id ? areas.get(row.area_id) ?? null : null,
      providerId: row.acquisition_provider_id,
      provider: row.acquisition_provider_id
        ? providers.get(row.acquisition_provider_id) ?? null
        : null,
      acquiredOn: row.acquired_on,
      acquisitionCost: row.acquisition_cost,
      operationNotes: row.operation_notes,
      retirementReason: row.retirement_reason,
      retirementNotes: row.retirement_notes,
      retiredAt: row.retired_at,
      retiredBy: row.retired_by,
      technicalProfile: row.technical_profile,
      responsibleId: assignment?.person_id ?? null,
      responsible: assignment ? people.get(assignment.person_id) ?? "Sin asignar" : "Sin asignar",
    }
  })
}

export async function getAssets(): Promise<readonly Asset[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .is("archived_at", null)
    .order("inventory_number")

  assertResult(error)
  return hydrateAssets((data ?? []) as AssetRow[])
}

export async function getAssetCatalogs(providerId?: string | null): Promise<AssetCatalogs> {
  const { types, locations, areas, providers, people } = await getReferenceData(providerId)
  return {
    assetTypes: toCatalog(types),
    locations: toCatalog(locations),
    areas: toCatalog(areas),
    providers: toCatalog(providers),
    people: people.map(({ id, full_name }) => ({ id, name: full_name })),
  }
}

export async function getAssetByCode(code: string): Promise<Asset | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .eq("inventory_number", code)
    .is("archived_at", null)
    .maybeSingle()

  assertResult(error)
  if (!data) return null
  const [asset] = await hydrateAssets([data as AssetRow])
  return asset ?? null
}

export async function getAssetExpedient(code: string): Promise<AssetExpedientData | null> {
  const asset = await getAssetByCode(code)
  if (!asset) return null

  const supabase = await createClient()
  const [assignmentResult, maintenanceResult, historyResult, peopleResult, providersResult, profilesResult] = await Promise.all([
    supabase.from("asset_assignments").select("*").eq("asset_id", asset.id).eq("status", "active").maybeSingle(),
    supabase.from("asset_maintenances").select("*").eq("asset_id", asset.id).in("status", ["open", "in_progress"]).maybeSingle(),
    supabase.from("asset_history").select("*").eq("asset_id", asset.id).order("created_at", { ascending: false }).limit(100),
    supabase.from("people").select("*"),
    supabase.from("providers").select("*"),
    supabase.from("profiles").select("*"),
  ])

  ;[assignmentResult, maintenanceResult, historyResult, peopleResult, providersResult, profilesResult].forEach((result) => {
    assertResult(result.error)
  })

  const people = new Map(((peopleResult.data ?? []) as PersonRow[]).map((item) => [item.id, item.full_name]))
  const providers = new Map(((providersResult.data ?? []) as ProviderRow[]).map((item) => [item.id, item.name]))
  const profiles = new Map(((profilesResult.data ?? []) as ProfileRow[]).map((item) => [item.id, item.display_name]))
  const assignmentRow = assignmentResult.data
  const maintenanceRow = maintenanceResult.data

  const currentAssignment: AssetAssignment | null = assignmentRow ? {
    id: assignmentRow.id,
    personId: assignmentRow.person_id,
    personName: people.get(assignmentRow.person_id) ?? "Usuario no disponible",
    locationId: assignmentRow.location_id,
    assignedAt: assignmentRow.assigned_at,
    status: assignmentRow.status,
    returnedAt: assignmentRow.returned_at,
    closeReason: assignmentRow.close_reason,
    notes: assignmentRow.notes,
  } : null

  const activeMaintenance: AssetMaintenance | null = maintenanceRow ? {
    id: maintenanceRow.id,
    type: maintenanceRow.type,
    status: maintenanceRow.status,
    previousStatus: maintenanceRow.previous_asset_status,
    requestedAt: maintenanceRow.requested_at,
    startedAt: maintenanceRow.started_at,
    expectedReturnOn: maintenanceRow.expected_return_on,
    closedAt: maintenanceRow.closed_at,
    reason: maintenanceRow.reason,
    diagnosis: maintenanceRow.diagnosis,
    workPerformed: maintenanceRow.work_performed,
    providerId: maintenanceRow.provider_id,
    providerName: maintenanceRow.provider_id ? providers.get(maintenanceRow.provider_id) ?? null : null,
    cost: maintenanceRow.cost,
    resultStatus: maintenanceRow.result_status,
    nextMaintenanceOn: maintenanceRow.next_maintenance_on,
  } : null

  const history: AssetHistoryEvent[] = (historyResult.data ?? []).map((event) => ({
    id: event.id,
    eventType: event.event_type,
    description: event.description,
    previousStatus: event.previous_status,
    newStatus: event.new_status,
    actorName: event.actor_id ? profiles.get(event.actor_id) ?? "Sistema" : "Sistema",
    createdAt: event.created_at,
  }))

  return { asset, currentAssignment, activeMaintenance, history }
}

function technicalProfile(input: AssetFormInput) {
  return Object.fromEntries(Object.entries({
    processor: input.processor,
    ram_gb: input.ramGb,
    storage: input.storage,
    operating_system: input.operatingSystem,
    ip_address: input.ipAddress,
  }).filter(([, value]) => value !== null && value !== undefined && value !== ""))
}

export async function createAsset(input: AssetFormInput, actorId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase.from("assets").insert({
    inventory_number: input.inventoryNumber,
    name: input.name,
    asset_type_id: input.assetTypeId,
    brand: input.brand,
    model: input.model,
    serial_number: input.serialNumber,
    status: "registered",
    location_id: input.locationId,
    area_id: input.areaId,
    acquisition_provider_id: input.acquisitionProviderId,
    acquired_on: input.acquiredOn,
    acquisition_cost: input.acquisitionCost,
    technical_profile: technicalProfile(input),
    created_by: actorId,
    updated_by: actorId,
  }).select("inventory_number").single()

  assertResult(error)
  if (!data) throw new Error("Supabase no devolvió el activo creado.")
  return data.inventory_number
}

export async function updateAsset(input: AssetFormInput, actorId: string) {
  if (!input.id) throw new Error("El identificador del activo es obligatorio.")
  const supabase = await createClient()
  const { error } = await supabase.from("assets").update({
    inventory_number: input.inventoryNumber,
    name: input.name,
    asset_type_id: input.assetTypeId,
    brand: input.brand,
    model: input.model,
    serial_number: input.serialNumber,
    location_id: input.locationId,
    area_id: input.areaId,
    acquisition_provider_id: input.acquisitionProviderId,
    acquired_on: input.acquiredOn,
    acquisition_cost: input.acquisitionCost,
    technical_profile: technicalProfile(input),
    updated_by: actorId,
  }).eq("id", input.id)

  assertResult(error)
  return input.inventoryNumber
}

export async function assignAsset(input: AssignmentInput, actorId: string) {
  const supabase = await createClient()
  const { error } = await supabase.from("asset_assignments").insert({
    asset_id: input.assetId,
    person_id: input.personId,
    location_id: input.locationId,
    assigned_by: actorId,
    notes: input.notes,
  })
  assertResult(error)
}

export async function closeAssignment(input: CloseAssignmentInput) {
  const supabase = await createClient()
  const { error } = await supabase.from("asset_assignments").update({
    status: input.closeStatus,
    returned_at: new Date().toISOString(),
    close_reason: input.closeReason,
  }).eq("id", input.assignmentId)
  assertResult(error)
}

export async function openMaintenance(input: MaintenanceInput, actorId: string) {
  const supabase = await createClient()
  const { error } = await supabase.from("asset_maintenances").insert({
    asset_id: input.assetId,
    type: input.type,
    reason: input.reason,
    provider_id: input.providerId,
    expected_return_on: input.expectedReturnOn,
    started_at: new Date().toISOString(),
    responsible_id: actorId,
    previous_asset_status: "available",
  })
  assertResult(error)
}

export async function closeMaintenance(input: CloseMaintenanceInput) {
  const supabase = await createClient()
  const { error } = await supabase.from("asset_maintenances").update({
    status: "closed",
    closed_at: new Date().toISOString(),
    diagnosis: input.diagnosis,
    work_performed: input.workPerformed,
    result_status: input.resultStatus,
    cost: input.cost,
    next_maintenance_on: input.nextMaintenanceOn,
  }).eq("id", input.maintenanceId)
  assertResult(error)
}

export async function retireAsset(input: RetireAssetInput, actorId: string) {
  const supabase = await createClient()
  const retiredAt = new Date().toISOString()
  const { error } = await supabase.from("assets").update({
    status: "retired",
    retirement_reason: input.reason,
    retirement_notes: input.notes,
    retired_at: retiredAt,
    retired_by: actorId,
    archived_at: retiredAt,
    updated_by: actorId,
  }).eq("id", input.assetId)

  assertResult(error)
}

export async function placeAssetInOperation(input: OperationPlacementInput, actorId: string) {
  const supabase = await createClient()
  const { error } = await supabase.from("assets").update({
    status: "in_operation",
    location_id: input.locationId,
    area_id: input.areaId,
    operation_notes: input.notes,
    updated_by: actorId,
  }).eq("id", input.assetId)

  assertResult(error)
}

export async function removeAssetFromOperation(input: OperationRemovalInput, actorId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from("assets")
    .update({
      status: "available",
      area_id: null,
      operation_notes: input.reason,
      updated_by: actorId,
    })
    .eq("id", input.assetId)
    .eq("status", "in_operation")
    .select("id")
    .single()

  assertResult(error)
}
