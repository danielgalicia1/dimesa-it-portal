import { notFound } from "next/navigation"

import { UserFormPage } from "@/features/users/UserFormPage"
import { getPersonById, getPersonCatalogs } from "@/services/person.service"

interface EditUserPageProps {
  params: Promise<{ id: string }>
}

export const dynamic = "force-dynamic"

export default async function EditUserPage({ params }: EditUserPageProps) {
  const { id } = await params
  const [user, catalogs] = await Promise.all([getPersonById(id), getPersonCatalogs()])
  if (!user) notFound()
  return <UserFormPage user={user} catalogs={catalogs} />
}
