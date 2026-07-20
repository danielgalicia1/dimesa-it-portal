"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"
import {
  providerContactSchema,
  providerFormSchema,
  providerOfferingSchema,
  providerStatusSchema,
} from "@/schemas/provider"
import {
  createProvider,
  saveProviderContact,
  saveProviderOffering,
  setProviderActive,
  updateProvider,
} from "@/services/provider.service"

import type { ProviderActionState } from "./action-state"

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
  if (profile.role === "viewer") throw new Error("Tu perfil es de consulta y no puede modificar Proveedores.")
}

function validationMessage(issues: readonly { message: string }[]) {
  return issues[0]?.message ?? "Revisa los datos ingresados."
}

function operationMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "No fue posible guardar el Proveedor."
  if (message.includes("providers_name_key") || message.includes("providers_name_ci_unique")) {
    return "Ya existe un Proveedor con ese nombre."
  }
  if (message.includes("providers_tax_id_ci_unique")) return "Ya existe un Proveedor con ese RFC."
  if (message.includes("provider_offerings_name_ci_unique")) {
    return "Ese producto o servicio ya está registrado para el Proveedor."
  }
  return message
}

function revalidateProvider(id: string) {
  revalidatePath("/providers")
  revalidatePath(`/providers/${id}`)
  revalidatePath("/assets")
  revalidatePath("/assets/[code]", "page")
}

export async function saveProviderAction(
  _previousState: ProviderActionState,
  formData: FormData
): Promise<ProviderActionState> {
  const parsed = providerFormSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }

  let providerId: string
  try {
    await requireOperator()
    providerId = parsed.data.id
      ? await updateProvider(parsed.data)
      : await createProvider(parsed.data)
  } catch (error) {
    return { success: false, message: operationMessage(error) }
  }

  revalidateProvider(providerId)
  redirect(`/providers/${providerId}`)
}

export async function setProviderActiveAction(
  _previousState: ProviderActionState,
  formData: FormData
): Promise<ProviderActionState> {
  const parsed = providerStatusSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }

  try {
    await requireOperator()
    await setProviderActive(parsed.data)
  } catch (error) {
    return { success: false, message: operationMessage(error) }
  }

  revalidateProvider(parsed.data.id)
  return { success: true, message: null }
}

export async function saveProviderContactAction(
  _previousState: ProviderActionState,
  formData: FormData
): Promise<ProviderActionState> {
  const parsed = providerContactSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }

  try {
    await requireOperator()
    await saveProviderContact(parsed.data)
  } catch (error) {
    return { success: false, message: operationMessage(error) }
  }

  revalidateProvider(parsed.data.providerId)
  return { success: true, message: "Contacto guardado." }
}

export async function saveProviderOfferingAction(
  _previousState: ProviderActionState,
  formData: FormData
): Promise<ProviderActionState> {
  const parsed = providerOfferingSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }

  try {
    await requireOperator()
    await saveProviderOffering(parsed.data)
  } catch (error) {
    return { success: false, message: operationMessage(error) }
  }

  revalidateProvider(parsed.data.providerId)
  return { success: true, message: "Producto o servicio guardado." }
}
