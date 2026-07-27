import { redirect } from "next/navigation"

import { UserImportPage } from "@/features/users/import/UserImportPage"
import { createClient } from "@/lib/supabase/server"
import { getUserImportBatches } from "@/services/user-import.service"

export const dynamic = "force-dynamic"

export default async function ImportUsersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login?next=%2Fusers%2Fimport")

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", user.id)
    .single()
  if (error || !profile?.active || profile.role === "viewer") redirect("/users")

  const batches = await getUserImportBatches()
  return <UserImportPage batches={batches} />
}
