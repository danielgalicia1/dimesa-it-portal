"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { licenseSchema, renewalSchema } from "@/schemas/license"
import { addRenewal, saveLicense } from "@/services/license.service"
import type { LicenseActionState } from "./action-state"

async function operator() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("La sesión expiró.")
  const { data } = await supabase.from("profiles").select("role,active").eq("id", user.id).single()
  if (!data?.active || data.role === "viewer") throw new Error("Tu perfil no puede modificar Licencias.")
  return user.id
}

export async function saveLicenseAction(_: LicenseActionState, formData: FormData): Promise<LicenseActionState> {
  const parsed = licenseSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Revisa los datos." }
  let id: string
  try { await operator(); id = await saveLicense(parsed.data) }
  catch (error) { return { success: false, message: error instanceof Error ? error.message : "No fue posible guardar." } }
  revalidatePath("/licenses"); revalidatePath("/"); redirect(`/licenses/${id}`)
}

export async function addRenewalAction(_: LicenseActionState, formData: FormData): Promise<LicenseActionState> {
  const parsed = renewalSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Revisa los datos." }
  try { await operator(); await addRenewal(parsed.data) }
  catch (error) { return { success: false, message: error instanceof Error ? error.message : "No fue posible registrar el pago." } }
  revalidatePath(`/licenses/${parsed.data.licenseId}`); revalidatePath("/licenses"); revalidatePath("/")
  return { success: true, message: "Pago o renovación registrado." }
}
