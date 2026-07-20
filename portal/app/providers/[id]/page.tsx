import { notFound } from "next/navigation"

import { ProviderExpedient } from "@/features/providers/ProviderExpedient"
import { getProviderExpedient } from "@/services/provider.service"

interface ProviderExpedientPageProps {
  params: Promise<{ id: string }>
}

export const dynamic = "force-dynamic"

export default async function ProviderExpedientPage({ params }: ProviderExpedientPageProps) {
  const { id } = await params
  const data = await getProviderExpedient(id)
  if (!data) notFound()
  return <ProviderExpedient data={data} />
}
