"use server"

import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"
import { authSchema } from "@/schemas/auth"

export interface AuthActionState {
  message: string | null
}

export async function authenticate(
  _previousState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = authSchema.safeParse(Object.fromEntries(formData))

  if (!parsed.success) {
    return { message: parsed.error.issues[0]?.message ?? "Revisa los datos ingresados." }
  }

  const supabase = await createClient()
  const { email, password, displayName, intent } = parsed.data

  if (intent === "sign-up") {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName || email.split("@")[0] } },
    })

    if (error) {
      return { message: error.message }
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      return { message: "No fue posible iniciar sesión. Verifica tus credenciales." }
    }
  }

  redirect("/assets")
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/login")
}

