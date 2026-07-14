"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"
import {
  assetFormSchema,
  assignmentSchema,
  closeAssignmentSchema,
  closeMaintenanceSchema,
  maintenanceSchema,
} from "@/schemas/asset"
import {
  assignAsset,
  closeAssignment,
  closeMaintenance,
  createAsset,
  openMaintenance,
  updateAsset,
} from "@/services/asset.service"

export interface AssetActionState {
  message: string | null
  success: boolean
}

export const initialAssetActionState: AssetActionState = {
  message: null,
  success: false,
}

async function requireOperator() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error("Tu sesión expiró. Inicia sesión nuevamente.")
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", user.id)
    .single()

  if (error || !profile?.active) {
    throw new Error("Tu perfil no está habilitado para operar el portal.")
  }

  if (profile.role === "viewer") {
    throw new Error("Tu perfil es de consulta y no puede modificar Activos TI.")
  }

  return user.id
}

function validationMessage(issues: readonly { message: string }[]) {
  return issues[0]?.message ?? "Revisa los datos ingresados."
}

export async function saveAssetAction(
  _previousState: AssetActionState,
  formData: FormData
): Promise<AssetActionState> {
  const parsed = assetFormSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { success: false, message: validationMessage(parsed.error.issues) }
  }

  let code: string
  try {
    const actorId = await requireOperator()
    code = parsed.data.id
      ? await updateAsset(parsed.data, actorId)
      : await createAsset(parsed.data, actorId)
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "No fue posible guardar el activo." }
  }

  revalidatePath("/assets")
  revalidatePath(`/assets/${encodeURIComponent(code)}`)
  redirect(`/assets/${encodeURIComponent(code)}`)
}

export async function assignmentAction(
  _previousState: AssetActionState,
  formData: FormData
): Promise<AssetActionState> {
  const intent = formData.get("intent")
  let assetCode: string

  try {
    if (intent === "close") {
      const parsed = closeAssignmentSchema.safeParse(Object.fromEntries(formData))
      if (!parsed.success) {
        return { success: false, message: validationMessage(parsed.error.issues) }
      }
      await requireOperator()
      await closeAssignment(parsed.data)
      assetCode = parsed.data.assetCode
    } else {
      const parsed = assignmentSchema.safeParse(Object.fromEntries(formData))
      if (!parsed.success) {
        return { success: false, message: validationMessage(parsed.error.issues) }
      }
      const actorId = await requireOperator()
      await assignAsset(parsed.data, actorId)
      assetCode = parsed.data.assetCode
    }
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "No fue posible actualizar la asignación." }
  }

  revalidatePath(`/assets/${encodeURIComponent(assetCode)}`)
  redirect(`/assets/${encodeURIComponent(assetCode)}#usuario-asignado`)
}

export async function maintenanceAction(
  _previousState: AssetActionState,
  formData: FormData
): Promise<AssetActionState> {
  const intent = formData.get("intent")
  let assetCode: string

  try {
    if (intent === "close") {
      const parsed = closeMaintenanceSchema.safeParse(Object.fromEntries(formData))
      if (!parsed.success) {
        return { success: false, message: validationMessage(parsed.error.issues) }
      }
      await requireOperator()
      await closeMaintenance(parsed.data)
      assetCode = parsed.data.assetCode
    } else {
      const parsed = maintenanceSchema.safeParse(Object.fromEntries(formData))
      if (!parsed.success) {
        return { success: false, message: validationMessage(parsed.error.issues) }
      }
      const actorId = await requireOperator()
      await openMaintenance(parsed.data, actorId)
      assetCode = parsed.data.assetCode
    }
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "No fue posible actualizar el mantenimiento." }
  }

  revalidatePath(`/assets/${encodeURIComponent(assetCode)}`)
  redirect(`/assets/${encodeURIComponent(assetCode)}#mantenimiento`)
}
