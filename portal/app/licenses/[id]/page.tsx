import { notFound } from "next/navigation"
import { LicenseDetailPage } from "@/features/licenses/LicenseDetailPage"
import { getLicense } from "@/services/license.service"
export const dynamic = "force-dynamic"
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const data = await getLicense(id); if (!data) notFound(); return <LicenseDetailPage data={data} /> }
