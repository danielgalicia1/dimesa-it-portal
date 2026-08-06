import { LicenseFormPage } from "@/features/licenses/LicenseFormPage"
import { getLicenseProviders } from "@/services/license.service"
export const dynamic = "force-dynamic"
export default async function Page() { return <LicenseFormPage providers={await getLicenseProviders()} /> }
