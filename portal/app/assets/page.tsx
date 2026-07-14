import { Assets } from "@/features/assets/Assets"
import { AssetProvider } from "@/providers/AssetProvider"
import { getAssets } from "@/services/asset.service"

export const dynamic = "force-dynamic"

export default async function AssetsPage() {
  const assets = await getAssets()

  return (
    <AssetProvider initialAssets={assets}>
      <Assets />
    </AssetProvider>
  )
}
