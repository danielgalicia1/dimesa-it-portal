import { notFound } from "next/navigation"
import { LicenseFormPage } from "@/features/licenses/LicenseFormPage"
import { getLicense, getLicenseProviders } from "@/services/license.service"
export const dynamic = "force-dynamic"
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const [data, providers] = await Promise.all([getLicense(id), getLicenseProviders()]); if (!data) notFound(); return <LicenseFormPage license={data.license} providers={providers} /> }
