import { Providers } from "@/features/providers/Providers"
import { ProviderCatalogProvider } from "@/providers/ProviderCatalogProvider"
import { getProviders } from "@/services/provider.service"

export const dynamic = "force-dynamic"

export default async function ProvidersPage() {
  const providers = await getProviders()
  return <ProviderCatalogProvider initialProviders={providers}><Providers /></ProviderCatalogProvider>
}
