import { notFound } from "next/navigation"

import { ProviderFormPage } from "@/features/providers/ProviderFormPage"
import { getProviderById } from "@/services/provider.service"

interface EditProviderPageProps {
  params: Promise<{ id: string }>
}

export const dynamic = "force-dynamic"

export default async function EditProviderPage({ params }: EditProviderPageProps) {
  const { id } = await params
  const provider = await getProviderById(id)
  if (!provider) notFound()
  return <ProviderFormPage provider={provider} />
}
