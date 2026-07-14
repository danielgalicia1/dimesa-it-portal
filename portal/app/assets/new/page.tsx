import { AssetFormPage } from "@/features/assets/AssetFormPage"
import { getAssetCatalogs } from "@/services/asset.service"

export const dynamic = "force-dynamic"

export default async function NewAssetPage() {
  const catalogs = await getAssetCatalogs()
  return <AssetFormPage catalogs={catalogs} />
}

