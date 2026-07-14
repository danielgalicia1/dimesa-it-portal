export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !publishableKey) {
    throw new Error(
      "Supabase no está configurado. Copia .env.example a .env.local y agrega las credenciales del entorno."
    )
  }

  return { url, publishableKey }
}

