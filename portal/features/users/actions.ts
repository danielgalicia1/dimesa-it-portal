"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"
import { personFormSchema, personStatusSchema } from "@/schemas/person"
import { createPerson, setPersonActive, updatePerson } from "@/services/person.service"

import type { UserActionState } from "./action-state"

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
  if (profile.role === "viewer") throw new Error("Tu perfil es de consulta y no puede modificar Usuarios.")
}

function validationMessage(issues: readonly { message: string }[]) {
  return issues[0]?.message ?? "Revisa los datos ingresados."
}

function operationMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "No fue posible guardar el usuario."
  if (message.includes("people_employee_number_key")) return "Ya existe un usuario con ese número de empleado."
  if (message.includes("people_email_key")) return "Ya existe un usuario con ese correo electrónico."
  return message
}

export async function saveUserAction(
  _previousState: UserActionState,
  formData: FormData
): Promise<UserActionState> {
  const parsed = personFormSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }

  try {
    await requireOperator()
    if (parsed.data.id) await updatePerson(parsed.data)
    else await createPerson(parsed.data)
  } catch (error) {
    return { success: false, message: operationMessage(error) }
  }

  revalidatePath("/users")
  redirect("/users")
}

export async function setUserActiveAction(
  _previousState: UserActionState,
  formData: FormData
): Promise<UserActionState> {
  const parsed = personStatusSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, message: validationMessage(parsed.error.issues) }

  try {
    await requireOperator()
    await setPersonActive(parsed.data)
  } catch (error) {
    return { success: false, message: operationMessage(error) }
  }

  revalidatePath("/users")
  revalidatePath("/assets")
  return { success: true, message: null }
}
