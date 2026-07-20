import "server-only"

import { createClient } from "@/lib/supabase/server"
import type {
  ProviderContactInput,
  ProviderFormInput,
  ProviderOfferingInput,
  ProviderStatusInput,
} from "@/schemas/provider"
import type { Tables } from "@/types/database"
import type {
  Provider,
  ProviderContact,
  ProviderExpedientData,
  ProviderOffering,
  ProviderOfferingCategory,
  ProviderOfferingType,
} from "@/types/provider"

type AssetRow = Tables<"assets">
type ContactRow = Tables<"provider_contacts">
type LicenseRow = Tables<"licenses">
type MaintenanceRow = Tables<"asset_maintenances">
type OfferingRow = Tables<"provider_offerings">
type ProviderRow = Tables<"providers">
type WarrantyRow = Tables<"asset_warranties">

function assertResult(error: { message: string } | null) {
  if (error) throw new Error(error.message)
}

function mapContact(row: ContactRow): ProviderContact {
  return {
    id: row.id,
    providerId: row.provider_id,
    name: row.name,
    role: row.role,
    email: row.email,
    phone: row.phone,
    isPrimary: row.is_primary,
    active: row.active,
  }
}

function mapOffering(row: OfferingRow): ProviderOffering {
  return {
    id: row.id,
    providerId: row.provider_id,
    name: row.name,
    offeringType: row.offering_type as ProviderOfferingType,
    brandPlatform: row.brand_platform,
    category: row.category as ProviderOfferingCategory,
    description: row.description,
    active: row.active,
  }
}

function countByProvider(rows: readonly { provider_id: string | null }[]) {
  const counts = new Map<string, number>()
  rows.forEach((row) => {
    if (row.provider_id) counts.set(row.provider_id, (counts.get(row.provider_id) ?? 0) + 1)
  })
  return counts
}

export async function getProviders(): Promise<readonly Provider[]> {
  const supabase = await createClient()
  const [
    providersResult,
    contactsResult,
    offeringsResult,
    assetsResult,
    maintenancesResult,
    licensesResult,
    warrantiesResult,
  ] = await Promise.all([
    supabase.from("providers").select("*").order("name"),
    supabase.from("provider_contacts").select("*").order("is_primary", { ascending: false }).order("name"),
    supabase.from("provider_offerings").select("*").order("name"),
    supabase.from("assets").select("acquisition_provider_id"),
    supabase.from("asset_maintenances").select("provider_id"),
    supabase.from("licenses").select("provider_id"),
    supabase.from("asset_warranties").select("provider_id"),
  ])

  ;[
    providersResult,
    contactsResult,
    offeringsResult,
    assetsResult,
    maintenancesResult,
    licensesResult,
    warrantiesResult,
  ].forEach((result) => assertResult(result.error))

  const contacts = (contactsResult.data ?? []) as ContactRow[]
  const offerings = (offeringsResult.data ?? []) as OfferingRow[]
  const assetCounts = countByProvider(
    (assetsResult.data ?? []).map((row) => ({ provider_id: row.acquisition_provider_id }))
  )
  const maintenanceCounts = countByProvider(maintenancesResult.data ?? [])
  const licenseCounts = countByProvider(licensesResult.data ?? [])
  const warrantyCounts = countByProvider(warrantiesResult.data ?? [])

  return ((providersResult.data ?? []) as ProviderRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    legalName: row.legal_name,
    taxId: row.tax_id,
    email: row.email,
    phone: row.phone,
    website: row.website,
    notes: row.notes,
    active: row.active,
    contacts: contacts.filter((contact) => contact.provider_id === row.id).map(mapContact),
    offerings: offerings.filter((offering) => offering.provider_id === row.id).map(mapOffering),
    relations: {
      assets: assetCounts.get(row.id) ?? 0,
      maintenances: maintenanceCounts.get(row.id) ?? 0,
      licenses: licenseCounts.get(row.id) ?? 0,
      warranties: warrantyCounts.get(row.id) ?? 0,
    },
  }))
}

export async function getProviderById(id: string): Promise<Provider | null> {
  const providers = await getProviders()
  return providers.find((provider) => provider.id === id) ?? null
}

export async function getProviderExpedient(id: string): Promise<ProviderExpedientData | null> {
  const supabase = await createClient()
  const provider = await getProviderById(id)
  if (!provider) return null

  const [assetsResult, maintenancesResult, licensesResult, warrantiesResult] = await Promise.all([
    supabase.from("assets").select("*").eq("acquisition_provider_id", id).order("inventory_number"),
    supabase.from("asset_maintenances").select("*").eq("provider_id", id).order("requested_at", { ascending: false }),
    supabase.from("licenses").select("*").eq("provider_id", id).order("product"),
    supabase.from("asset_warranties").select("*").eq("provider_id", id).order("expires_on"),
  ])

  ;[assetsResult, maintenancesResult, licensesResult, warrantiesResult].forEach((result) => {
    assertResult(result.error)
  })

  const assets = (assetsResult.data ?? []) as AssetRow[]
  const maintenances = (maintenancesResult.data ?? []) as MaintenanceRow[]
  const warranties = (warrantiesResult.data ?? []) as WarrantyRow[]
  const relatedAssetIds = Array.from(new Set([
    ...maintenances.map((item) => item.asset_id),
    ...warranties.map((item) => item.asset_id),
  ]))

  let relationAssets: AssetRow[] = []
  if (relatedAssetIds.length > 0) {
    const relationAssetsResult = await supabase.from("assets").select("*").in("id", relatedAssetIds)
    assertResult(relationAssetsResult.error)
    relationAssets = (relationAssetsResult.data ?? []) as AssetRow[]
  }

  const assetById = new Map([...assets, ...relationAssets].map((asset) => [asset.id, asset]))

  return {
    provider,
    assets: assets.map((asset) => ({
      id: asset.id,
      code: asset.inventory_number,
      name: asset.name,
      status: asset.status,
    })),
    maintenances: maintenances.map((maintenance) => {
      const asset = assetById.get(maintenance.asset_id)
      return {
        id: maintenance.id,
        assetCode: asset?.inventory_number ?? "Activo",
        assetName: asset?.name ?? "No disponible",
        type: maintenance.type,
        status: maintenance.status,
        reason: maintenance.reason,
      }
    }),
    licenses: ((licensesResult.data ?? []) as LicenseRow[]).map((license) => ({
      id: license.id,
      product: license.product,
      modality: license.modality,
      active: license.active,
      expiresOn: license.expires_on,
    })),
    warranties: warranties.map((warranty) => {
      const asset = assetById.get(warranty.asset_id)
      return {
        id: warranty.id,
        assetCode: asset?.inventory_number ?? "Activo",
        assetName: asset?.name ?? "No disponible",
        warrantyType: warranty.warranty_type,
        expiresOn: warranty.expires_on,
      }
    }),
  }
}

export async function createProvider(input: ProviderFormInput) {
  const supabase = await createClient()
  const { data, error } = await supabase.from("providers").insert({
    name: input.name,
    legal_name: input.legalName,
    tax_id: input.taxId,
    email: input.email,
    phone: input.phone,
    website: input.website,
    notes: input.notes,
  }).select("id").single()

  assertResult(error)
  if (!data) throw new Error("Supabase no devolvió el Proveedor creado.")
  return data.id
}

export async function updateProvider(input: ProviderFormInput) {
  if (!input.id) throw new Error("El identificador del Proveedor es obligatorio.")
  const supabase = await createClient()
  const { error } = await supabase.from("providers").update({
    name: input.name,
    legal_name: input.legalName,
    tax_id: input.taxId,
    email: input.email,
    phone: input.phone,
    website: input.website,
    notes: input.notes,
  }).eq("id", input.id)

  assertResult(error)
  return input.id
}

export async function setProviderActive(input: ProviderStatusInput) {
  const supabase = await createClient()
  const { error } = await supabase.from("providers").update({ active: input.active }).eq("id", input.id)
  assertResult(error)
}

export async function saveProviderContact(input: ProviderContactInput) {
  const supabase = await createClient()
  const isPrimary = input.active && input.isPrimary

  if (isPrimary) {
    let query = supabase
      .from("provider_contacts")
      .update({ is_primary: false })
      .eq("provider_id", input.providerId)
    if (input.id) query = query.neq("id", input.id)
    const { error } = await query
    assertResult(error)
  }

  const values = {
    provider_id: input.providerId,
    name: input.name,
    role: input.role,
    email: input.email,
    phone: input.phone,
    is_primary: isPrimary,
    active: input.active,
  }

  const result = input.id
    ? await supabase.from("provider_contacts").update(values).eq("id", input.id).eq("provider_id", input.providerId)
    : await supabase.from("provider_contacts").insert(values)
  assertResult(result.error)
}

export async function saveProviderOffering(input: ProviderOfferingInput) {
  const supabase = await createClient()
  const values = {
    provider_id: input.providerId,
    name: input.name,
    offering_type: input.offeringType,
    brand_platform: input.brandPlatform,
    category: input.category,
    description: input.description,
    active: input.active,
  }

  const result = input.id
    ? await supabase.from("provider_offerings").update(values).eq("id", input.id).eq("provider_id", input.providerId)
    : await supabase.from("provider_offerings").insert(values)
  assertResult(result.error)
}
