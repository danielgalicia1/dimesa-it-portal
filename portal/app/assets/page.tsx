import { Assets } from "@/features/assets/Assets"
import { AssetProvider } from "@/providers/AssetProvider"

export default function AssetsPage() {
  return (
    <AssetProvider>
      <Assets />
    </AssetProvider>
  )
}
