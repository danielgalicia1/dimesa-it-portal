"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { createClient } from "@/lib/supabase/server"
import { importUserBatch, previewUserImport } from "@/services/user-import.service"
import type { UserImportActionResult, UserImportRequest } from "@/types/user-import"

const importRequestSchema = z.object({
  fileName: z.string().trim().min(1).max(255),
  csvText: z.string().min(1).max(1_000_000),
})

async function requireOperator() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Tu sesión expiró. Inicia sesión nuevamente.")

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", user.id)
    .single()

  if (error || !profile?.active) throw new Error("Tu perfil no está habilitado para operar el portal.")
  if (profile.role === "viewer") {
    throw new Error("Tu perfil es de consulta y no puede importar Usuarios.")
  }
}

function importErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "No fue posible importar los Usuarios."
  if (message.includes("USER_IMPORT_NOT_AUTHORIZED")) return "Tu perfil no puede importar Usuarios."
  if (message.includes("USER_IMPORT_EXISTING_EMPLOYEE_NUMBER") || message.includes("people_employee_number")) {
    return "Otro proceso registró uno de los números de empleado. Genera nuevamente la vista previa."
  }
  if (message.includes("USER_IMPORT_EXISTING_EMAIL") || message.includes("people_email")) {
    return "Otro proceso registró uno de los correos. Genera nuevamente la vista previa."
  }
  if (message.includes("USER_IMPORT_PREVIEW_INVALID")) {
    return "La vista previa contiene errores y no puede confirmarse."
  }
  if (message.includes("USER_IMPORT_")) {
    return "La base de datos rechazó el lote porque ya no cumple las reglas de importación."
  }
  return message
}

function parseRequest(request: UserImportRequest): UserImportRequest | null {
  const parsed = importRequestSchema.safeParse(request)
  return parsed.success ? parsed.data : null
}

export async function previewUserImportAction(
  request: UserImportRequest
): Promise<UserImportActionResult> {
  const parsed = parseRequest(request)
  if (!parsed) return { success: false, message: "El archivo CSV no es válido o excede el límite permitido." }

  try {
    await requireOperator()
    const preview = await previewUserImport(parsed.fileName, parsed.csvText)
    return {
      success: preview.canImport,
      message: preview.message ?? `${preview.totalRows} filas listas para importar.`,
      preview,
    }
  } catch (error) {
    return { success: false, message: importErrorMessage(error) }
  }
}

export async function confirmUserImportAction(
  request: UserImportRequest
): Promise<UserImportActionResult> {
  const parsed = parseRequest(request)
  if (!parsed) return { success: false, message: "El archivo CSV no es válido o excede el límite permitido." }

  try {
    await requireOperator()
    const preview = await previewUserImport(parsed.fileName, parsed.csvText)
    if (!preview.canImport) {
      return {
        success: false,
        message: preview.message ?? "La validación cambió. Revisa nuevamente el archivo.",
        preview,
      }
    }

    const batchId = await importUserBatch(preview)
    revalidatePath("/users")
    revalidatePath("/users/import")
    revalidatePath("/")
    revalidatePath("/assets")
    return {
      success: true,
      message: `Proceso completado: ${preview.newRows} nuevos, ${preview.updatedRows} actualizados y ${preview.unchangedRows} sin cambios.`,
      batchId,
      createdCount: preview.newRows,
    }
  } catch (error) {
    return { success: false, message: importErrorMessage(error) }
  }
}
