import { Users } from "@/features/users/Users"
import { UserProvider } from "@/providers/UserProvider"
import { getPeople } from "@/services/person.service"

export const dynamic = "force-dynamic"

export default async function UsersPage() {
  const users = await getPeople()
  return <UserProvider initialUsers={users}><Users /></UserProvider>
}
