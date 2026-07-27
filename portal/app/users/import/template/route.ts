import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return new Response("No autorizado", { status: 401 })

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", user.id)
    .single()

  if (error || !profile?.active || profile.role === "viewer") {
    return new Response("Sin permisos para importar Usuarios", { status: 403 })
  }

  const template = "\uFEFFnumero_empleado;nombre_completo;correo;area;ubicacion\r\n"
  return new Response(template, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Disposition": 'attachment; filename="plantilla_usuarios.csv"',
      "Content-Type": "text/csv; charset=utf-8",
    },
  })
}
