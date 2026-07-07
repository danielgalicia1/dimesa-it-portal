import { AssetExpedient } from "@/features/assets/AssetExpedient"
import { AssetProvider } from "@/providers/AssetProvider"

interface AssetExpedientPageProps {
  params: Promise<{ code: string }>
}

export default async function AssetExpedientPage({
  params,
}: AssetExpedientPageProps) {
  const { code } = await params

  return (
    <AssetProvider>
      <AssetExpedient assetCode={decodeURIComponent(code)} />
    </AssetProvider>
  )
}
