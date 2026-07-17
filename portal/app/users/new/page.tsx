import { UserFormPage } from "@/features/users/UserFormPage"
import { getPersonCatalogs } from "@/services/person.service"

export const dynamic = "force-dynamic"

export default async function NewUserPage() {
  const catalogs = await getPersonCatalogs()
  return <UserFormPage catalogs={catalogs} />
}
