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
  operationPlacementSchema,
  operationRemovalSchema,
  retireAssetSchema,
} from "@/schemas/asset"
import {
  assignAsset,
  closeAssignment,
  closeMaintenance,
  createAsset,
  openMaintenance,
  placeAssetInOperation,
  removeAssetFromOperation,
  retireAsset,
  updateAsset,
} from "@/services/asset.service"

import type { AssetActionState } from "./action-state"

async function requireOperator(allowedRoles?: readonly string[]) {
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

  if (allowedRoles && !allowedRoles.includes(profile.role)) {
    throw new Error("Solo un Superadministrador, Administrador o Responsable de TI puede dar de baja un activo.")
  }

  return user.id
}

function retirementErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "No fue posible dar de baja el activo."
  if (message.includes("active assignment")) return "Cierra la asignación vigente antes de dar de baja el activo."
  if (message.includes("active maintenance")) return "Cierra el mantenimiento vigente antes de dar de baja el activo."
  if (message.includes("Invalid asset status transition")) return "El estado actual no permite dar de baja el activo."
  return message
}

function operationErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "No fue posible actualizar la operación del activo."
  if (message.includes("active assignment")) return "Cierra la asignación vigente antes de poner el activo en operación."
  if (message.includes("active maintenance")) return "Cierra el mantenimiento vigente antes de poner el activo en operación."
  if (message.includes("requires a location and area")) return "Selecciona una ubicación y un área para poner el activo en operación."
  if (message.includes("Invalid asset status transition")) return "El estado actual no permite actualizar la operación del activo."
  return message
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

export async function retireAssetAction(
  _previousState: AssetActionState,
  formData: FormData
): Promise<AssetActionState> {
  const parsed = retireAssetSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { success: false, message: validationMessage(parsed.error.issues) }
  }

  try {
    const actorId = await requireOperator(["superadmin", "administrator", "it_manager"])
    await retireAsset(parsed.data, actorId)
  } catch (error) {
    return { success: false, message: retirementErrorMessage(error) }
  }

  revalidatePath("/assets")
  revalidatePath(`/assets/${encodeURIComponent(parsed.data.assetCode)}`)
  redirect(`/assets/${encodeURIComponent(parsed.data.assetCode)}#baja-activo`)
}

export async function operationAction(
  _previousState: AssetActionState,
  formData: FormData
): Promise<AssetActionState> {
  const intent = formData.get("intent")
  let assetCode: string

  try {
    const actorId = await requireOperator()
    if (intent === "remove") {
      const parsed = operationRemovalSchema.safeParse(Object.fromEntries(formData))
      if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }
      await removeAssetFromOperation(parsed.data, actorId)
      assetCode = parsed.data.assetCode
    } else {
      const parsed = operationPlacementSchema.safeParse(Object.fromEntries(formData))
      if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }
      await placeAssetInOperation(parsed.data, actorId)
      assetCode = parsed.data.assetCode
    }
  } catch (error) {
    return { success: false, message: operationErrorMessage(error) }
  }

  revalidatePath("/assets")
  revalidatePath(`/assets/${encodeURIComponent(assetCode)}`)
  redirect(`/assets/${encodeURIComponent(assetCode)}#operacion`)
}
