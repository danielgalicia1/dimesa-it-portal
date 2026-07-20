import { notFound } from "next/navigation"

import { AssetFormPage } from "@/features/assets/AssetFormPage"
import { getAssetByCode, getAssetCatalogs } from "@/services/asset.service"

interface EditAssetPageProps {
  params: Promise<{ code: string }>
}

export const dynamic = "force-dynamic"

export default async function EditAssetPage({ params }: EditAssetPageProps) {
  const { code } = await params
  const decodedCode = decodeURIComponent(code)
  const asset = await getAssetByCode(decodedCode)
  if (!asset) notFound()
  const catalogs = await getAssetCatalogs(asset.providerId)
  return <AssetFormPage asset={asset} catalogs={catalogs} />
}
