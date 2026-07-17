import "server-only"

import { createClient } from "@/lib/supabase/server"
import type { PersonFormInput, PersonStatusInput } from "@/schemas/person"
import type { Person, PersonCatalogItem, PersonCatalogs } from "@/types/person"
import type { Tables } from "@/types/database"

type AreaRow = Tables<"areas">
type LocationRow = Tables<"locations">
type PersonRow = Tables<"people">

function assertResult(error: { message: string } | null) {
  if (error) throw new Error(error.message)
}

function toCatalog(rows: readonly { id: string; name: string }[]): PersonCatalogItem[] {
  return rows.map(({ id, name }) => ({ id, name }))
}

async function getReferences() {
  const supabase = await createClient()
  const [areasResult, locationsResult] = await Promise.all([
    supabase.from("areas").select("*").eq("active", true).order("name"),
    supabase.from("locations").select("*").eq("active", true).order("name"),
  ])

  assertResult(areasResult.error)
  assertResult(locationsResult.error)

  return {
    areas: (areasResult.data ?? []) as AreaRow[],
    locations: (locationsResult.data ?? []) as LocationRow[],
  }
}

function mapPerson(row: PersonRow, areas: Map<string, string>, locations: Map<string, string>): Person {
  return {
    id: row.id,
    employeeNumber: row.employee_number,
    fullName: row.full_name,
    email: row.email,
    areaId: row.area_id,
    area: row.area_id ? areas.get(row.area_id) ?? null : null,
    locationId: row.location_id,
    location: row.location_id ? locations.get(row.location_id) ?? null : null,
    active: row.active,
  }
}

export async function getPeople(): Promise<readonly Person[]> {
  const supabase = await createClient()
  const [{ areas, locations }, peopleResult] = await Promise.all([
    getReferences(),
    supabase.from("people").select("*").order("full_name"),
  ])

  assertResult(peopleResult.error)
  const areaNames = new Map(areas.map((item) => [item.id, item.name]))
  const locationNames = new Map(locations.map((item) => [item.id, item.name]))
  return ((peopleResult.data ?? []) as PersonRow[]).map((row) => mapPerson(row, areaNames, locationNames))
}

export async function getPersonById(id: string): Promise<Person | null> {
  const supabase = await createClient()
  const [{ areas, locations }, personResult] = await Promise.all([
    getReferences(),
    supabase.from("people").select("*").eq("id", id).maybeSingle(),
  ])

  assertResult(personResult.error)
  if (!personResult.data) return null
  const areaNames = new Map(areas.map((item) => [item.id, item.name]))
  const locationNames = new Map(locations.map((item) => [item.id, item.name]))
  return mapPerson(personResult.data as PersonRow, areaNames, locationNames)
}

export async function getPersonCatalogs(): Promise<PersonCatalogs> {
  const { areas, locations } = await getReferences()
  return { areas: toCatalog(areas), locations: toCatalog(locations) }
}

export async function createPerson(input: PersonFormInput) {
  const supabase = await createClient()
  const { error } = await supabase.from("people").insert({
    employee_number: input.employeeNumber,
    full_name: input.fullName,
    email: input.email,
    area_id: input.areaId,
    location_id: input.locationId,
  })
  assertResult(error)
}

export async function updatePerson(input: PersonFormInput) {
  if (!input.id) throw new Error("El identificador del usuario es obligatorio.")
  const supabase = await createClient()
  const { error } = await supabase.from("people").update({
    employee_number: input.employeeNumber,
    full_name: input.fullName,
    email: input.email,
    area_id: input.areaId,
    location_id: input.locationId,
  }).eq("id", input.id)
  assertResult(error)
}

export async function setPersonActive(input: PersonStatusInput) {
  const supabase = await createClient()
  const { error } = await supabase.from("people").update({ active: input.active }).eq("id", input.id)
  assertResult(error)
}
