import "server-only"

import { createHash } from "node:crypto"

import { createClient } from "@/lib/supabase/server"
import type { PersonCatalogItem } from "@/types/person"
import type {
  UserImportBatch,
  UserImportPreview,
  UserImportRow,
} from "@/types/user-import"
import type { Json, Tables } from "@/types/database"

const MAX_IMPORT_ROWS = 500
const MAX_FILE_BYTES = 1_000_000
const EXPECTED_HEADERS = [
  "numero_empleado",
  "nombre_completo",
  "correo",
  "area",
  "ubicacion",
  "usuario_sugerido",
] as const

const HEADER_ALIASES: Readonly<Record<string, (typeof EXPECTED_HEADERS)[number]>> = {
  "nombre del trabajador": "nombre_completo",
  clave: "numero_empleado",
  "usuario sugerido": "usuario_sugerido",
  "correo sugerido": "correo",
  sucursal: "ubicacion",
}

type AreaRow = Tables<"areas">
type LocationRow = Tables<"locations">
type PersonRow = Tables<"people">
type ImportBatchRow = Tables<"user_import_batches">

interface CsvRow {
  readonly cells: readonly string[]
  readonly lineNumber: number
}

interface ImportReferences {
  readonly areas: readonly PersonCatalogItem[]
  readonly locations: readonly PersonCatalogItem[]
  readonly people: readonly Pick<
    PersonRow,
    "id" | "employee_number" | "full_name" | "email" | "area_id" | "location_id" | "active"
  >[]
}

function normalize(value: string) {
  return value
    .trim()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("es-MX")
}

function parseCsv(text: string, delimiter: "," | ";"): CsvRow[] {
  const rows: CsvRow[] = []
  let cells: string[] = []
  let field = ""
  let quoted = false
  let lineNumber = 1
  let rowLineNumber = 1

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index]

    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        field += '"'
        index += 1
      } else {
        quoted = !quoted
      }
      continue
    }

    if (character === delimiter && !quoted) {
      cells.push(field)
      field = ""
      continue
    }

    if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1
      cells.push(field)
      rows.push({ cells, lineNumber: rowLineNumber })
      cells = []
      field = ""
      lineNumber += 1
      rowLineNumber = lineNumber
      continue
    }

    if (character === "\n") lineNumber += 1
    field += character
  }

  if (quoted) throw new Error("El archivo contiene comillas sin cerrar.")
  cells.push(field)
  rows.push({ cells, lineNumber: rowLineNumber })
  return rows.filter((row) => row.cells.some((cell) => cell.trim().length > 0))
}

function resolveCsv(text: string) {
  const attempts = ([";", ","] as const).map((delimiter) => {
    const rows = parseCsv(text, delimiter)
    const headers = (rows[0]?.cells ?? []).map((header, index) => {
      const normalized = normalize(index === 0 ? header.replace(/^\uFEFF/, "") : header)
      return HEADER_ALIASES[normalized] ?? normalized
    })
    return { delimiter, rows, headers }
  })

  const resolved = attempts.find(({ headers }) =>
    headers.includes("numero_empleado") && headers.includes("nombre_completo")
  )
  if (!resolved) {
    throw new Error(
      "No se encontraron las columnas numero_empleado y nombre_completo. Usa la plantilla oficial."
    )
  }

  const duplicateHeader = resolved.headers.find(
    (header, index) => resolved.headers.indexOf(header) !== index
  )
  if (duplicateHeader) throw new Error(`La columna ${duplicateHeader} está repetida.`)

  const unknownHeader = resolved.headers.find(
    (header) => !EXPECTED_HEADERS.includes(header as (typeof EXPECTED_HEADERS)[number])
  )
  if (unknownHeader) throw new Error(`La columna ${unknownHeader} no forma parte de la plantilla.`)

  return resolved
}

function emptyPreview(fileName: string, csvText: string, message: string): UserImportPreview {
  return {
    fileName,
    fileSha256: createHash("sha256").update(csvText, "utf8").digest("hex"),
    rows: [],
    totalRows: 0,
    validRows: 0,
    newRows: 0,
    updatedRows: 0,
    unchangedRows: 0,
    duplicateRows: 0,
    errorRows: 0,
    canImport: false,
    message,
  }
}

async function getImportReferences(): Promise<ImportReferences> {
  const supabase = await createClient()
  const [areasResult, locationsResult, peopleResult] = await Promise.all([
    supabase.from("areas").select("id, name").eq("active", true).order("name"),
    supabase.from("locations").select("id, name").eq("active", true).order("name"),
    supabase.from("people").select("id, employee_number, full_name, email, area_id, location_id, active"),
  ])

  if (areasResult.error) throw new Error(areasResult.error.message)
  if (locationsResult.error) throw new Error(locationsResult.error.message)
  if (peopleResult.error) throw new Error(peopleResult.error.message)

  return {
    areas: ((areasResult.data ?? []) as Pick<AreaRow, "id" | "name">[]).map(({ id, name }) => ({ id, name })),
    locations: ((locationsResult.data ?? []) as Pick<LocationRow, "id" | "name">[]).map(({ id, name }) => ({ id, name })),
    people: (peopleResult.data ?? []) as ImportReferences["people"],
  }
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function previewUserImport(
  fileName: string,
  csvText: string
): Promise<UserImportPreview> {
  const normalizedFileName = fileName.trim()
  if (!normalizedFileName.toLocaleLowerCase("es-MX").endsWith(".csv")) {
    return emptyPreview(normalizedFileName, csvText, "Selecciona un archivo con extensión .csv.")
  }
  if (Buffer.byteLength(csvText, "utf8") > MAX_FILE_BYTES) {
    return emptyPreview(normalizedFileName, csvText, "El archivo excede el límite de 1 MB.")
  }
  if (!csvText.trim()) return emptyPreview(normalizedFileName, csvText, "El archivo está vacío.")

  let resolved: ReturnType<typeof resolveCsv>
  try {
    resolved = resolveCsv(csvText)
  } catch (error) {
    return emptyPreview(
      normalizedFileName,
      csvText,
      error instanceof Error ? error.message : "No fue posible leer el archivo CSV."
    )
  }

  const dataRows = resolved.rows.slice(1)
  if (dataRows.length === 0) {
    return emptyPreview(normalizedFileName, csvText, "El archivo no contiene Usuarios para importar.")
  }
  if (dataRows.length > MAX_IMPORT_ROWS) {
    return emptyPreview(
      normalizedFileName,
      csvText,
      `El archivo contiene ${dataRows.length} filas; el máximo permitido es ${MAX_IMPORT_ROWS}.`
    )
  }

  const references = await getImportReferences()
  const headerIndex = new Map(resolved.headers.map((header, index) => [header, index]))
  const areaMap = new Map(references.areas.map((item) => [normalize(item.name), item]))
  const locationMap = new Map(references.locations.map((item) => [normalize(item.name), item]))
  const peopleByEmployeeNumber = new Map(
    references.people.flatMap((person) => person.employee_number
      ? [[normalize(person.employee_number), person] as const]
      : [])
  )
  const peopleByEmail = new Map(
    references.people.flatMap((person) => person.email
      ? [[normalize(person.email), person] as const]
      : [])
  )
  const peopleByName = new Map<string, typeof references.people[number][]>()
  for (const person of references.people) {
    const key = normalize(person.full_name)
    peopleByName.set(key, [...(peopleByName.get(key) ?? []), person])
  }
  const employeeNumberFrequency = new Map<string, number>()
  const emailFrequency = new Map<string, number>()

  for (const row of dataRows) {
    const employeeNumber = row.cells[headerIndex.get("numero_empleado") ?? -1]?.trim() ?? ""
    const email = row.cells[headerIndex.get("correo") ?? -1]?.trim() ?? ""
    if (employeeNumber) {
      const key = normalize(employeeNumber)
      employeeNumberFrequency.set(key, (employeeNumberFrequency.get(key) ?? 0) + 1)
    }
    if (email) {
      const key = normalize(email)
      emailFrequency.set(key, (emailFrequency.get(key) ?? 0) + 1)
    }
  }

  const rows: UserImportRow[] = dataRows.map((row) => {
    const employeeNumber = row.cells[headerIndex.get("numero_empleado") ?? -1]?.trim() ?? ""
    const fullName = row.cells[headerIndex.get("nombre_completo") ?? -1]?.trim() ?? ""
    const emailValue = row.cells[headerIndex.get("correo") ?? -1]?.trim() ?? ""
    const areaValue = row.cells[headerIndex.get("area") ?? -1]?.trim() ?? ""
    const locationValue = row.cells[headerIndex.get("ubicacion") ?? -1]?.trim() ?? ""
    const area = areaValue ? areaMap.get(normalize(areaValue)) : undefined
    const location = locationValue ? locationMap.get(normalize(locationValue)) : undefined
    const issues: string[] = []
    let duplicate = false

    if (employeeNumber.length > 50) issues.push("El número de empleado excede 50 caracteres.")
    else if ((employeeNumberFrequency.get(normalize(employeeNumber)) ?? 0) > 1) {
      issues.push("El número de empleado está repetido dentro del archivo.")
      duplicate = true
    }

    if (fullName.length < 3) issues.push("El nombre debe tener al menos 3 caracteres.")
    else if (fullName.length > 160) issues.push("El nombre excede 160 caracteres.")

    if (emailValue && !isValidEmail(emailValue)) issues.push("El correo no tiene un formato válido.")
    else if (emailValue && (emailFrequency.get(normalize(emailValue)) ?? 0) > 1) {
      issues.push("El correo está repetido dentro del archivo.")
      duplicate = true
    }

    if (areaValue && !area) issues.push(`El Área “${areaValue}” no existe o está inactiva.`)
    if (locationValue && !location) {
      issues.push(`La Ubicación “${locationValue}” no existe o está inactiva.`)
    }

    const employeeMatch = employeeNumber ? peopleByEmployeeNumber.get(normalize(employeeNumber)) : undefined
    const emailMatch = emailValue ? peopleByEmail.get(normalize(emailValue)) : undefined
    const nameMatches = !employeeNumber && !emailValue
      ? peopleByName.get(normalize(fullName)) ?? []
      : []

    if (employeeMatch && emailMatch && employeeMatch.id !== emailMatch.id) {
      issues.push("La clave y el correo pertenecen a Usuarios diferentes en el portal.")
      duplicate = true
    }
    if (nameMatches.length > 1) {
      issues.push("Hay más de un Usuario con este nombre; agrega clave o correo para identificarlo.")
      duplicate = true
    }

    const existing = employeeMatch ?? emailMatch ?? (nameMatches.length === 1 ? nameMatches[0] : undefined)
    const hasChanges = existing
      ? normalize(existing.full_name) !== normalize(fullName)
        || (existing.employee_number ? normalize(existing.employee_number) : "") !== normalize(employeeNumber)
        || (existing.email ? normalize(existing.email) : "") !== normalize(emailValue)
        || existing.area_id !== (area?.id ?? null)
        || existing.location_id !== (location?.id ?? null)
        || !existing.active
      : false

    const status = issues.length > 0
      ? duplicate ? "duplicate" : "error"
      : !existing ? "new" : hasChanges ? "update" : "unchanged"

    return {
      rowNumber: row.lineNumber,
      targetPersonId: existing?.id ?? null,
      employeeNumber,
      fullName,
      email: emailValue || null,
      areaId: area?.id ?? null,
      area: area?.name ?? (areaValue || null),
      locationId: location?.id ?? null,
      location: location?.name ?? (locationValue || null),
      status,
      issues,
    }
  })

  const newRows = rows.filter((row) => row.status === "new").length
  const updatedRows = rows.filter((row) => row.status === "update").length
  const unchangedRows = rows.filter((row) => row.status === "unchanged").length
  const validRows = newRows + updatedRows + unchangedRows
  const duplicateRows = rows.filter((row) => row.status === "duplicate").length
  const errorRows = rows.filter((row) => row.status === "error").length

  return {
    fileName: normalizedFileName,
    fileSha256: createHash("sha256").update(csvText, "utf8").digest("hex"),
    rows,
    totalRows: rows.length,
    validRows,
    newRows,
    updatedRows,
    unchangedRows,
    duplicateRows,
    errorRows,
    canImport: rows.length > 0 && duplicateRows === 0 && errorRows === 0,
    message: duplicateRows > 0 || errorRows > 0
      ? "Corrige todas las filas marcadas antes de confirmar la importación."
      : null,
  }
}

export async function importUserBatch(preview: UserImportPreview) {
  if (!preview.canImport) throw new Error("USER_IMPORT_PREVIEW_INVALID")
  const rows: Json[] = preview.rows.map((row) => ({
    row_number: row.rowNumber,
    person_id: row.targetPersonId,
    row_action: row.status,
    employee_number: row.employeeNumber || null,
    full_name: row.fullName,
    email: row.email,
    area_id: row.areaId,
    location_id: row.locationId,
  }))

  const supabase = await createClient()
  const { data, error } = await supabase.rpc("import_people_batch", {
    p_file_name: preview.fileName,
    p_file_sha256: preview.fileSha256,
    p_rows: rows,
  })
  if (error) throw new Error(error.message)
  return data
}

export async function getUserImportBatches(): Promise<readonly UserImportBatch[]> {
  const supabase = await createClient()
  const [batchesResult, profilesResult] = await Promise.all([
    supabase.from("user_import_batches").select("*").order("created_at", { ascending: false }).limit(10),
    supabase.from("profiles").select("id, display_name"),
  ])
  if (batchesResult.error) throw new Error(batchesResult.error.message)
  if (profilesResult.error) throw new Error(profilesResult.error.message)

  const profileNames = new Map(
    (profilesResult.data ?? []).map((profile) => [profile.id, profile.display_name])
  )
  return ((batchesResult.data ?? []) as ImportBatchRow[]).map((batch) => ({
    id: batch.id,
    fileName: batch.file_name,
    importedBy: profileNames.get(batch.imported_by) ?? "Perfil no disponible",
    totalRows: batch.total_rows,
    createdCount: batch.created_count,
    updatedCount: batch.updated_count,
    unchangedCount: batch.unchanged_count,
    createdAt: batch.created_at,
  }))
}
