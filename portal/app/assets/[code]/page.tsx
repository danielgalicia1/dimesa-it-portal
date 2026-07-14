import { notFound } from "next/navigation"

import { AssetExpedient } from "@/features/assets/AssetExpedient"
import { getAssetCatalogs, getAssetExpedient } from "@/services/asset.service"

interface AssetExpedientPageProps {
  params: Promise<{ code: string }>
}
export const dynamic = "force-dynamic"

export default async function AssetExpedientPage({ params }: AssetExpedientPageProps) {
  const { code } = await params
  const decodedCode = decodeURIComponent(code)
  const [data, catalogs] = await Promise.all([
    getAssetExpedient(decodedCode),
    getAssetCatalogs(),
  ])

  if (!data) notFound()
  return <AssetExpedient data={data} catalogs={catalogs} />
}
