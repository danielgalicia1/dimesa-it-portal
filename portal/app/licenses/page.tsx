import { LicensesPage } from "@/features/licenses/LicensesPage"
import { getLicenses } from "@/services/license.service"
export const dynamic = "force-dynamic"
export default async function Page() { return <LicensesPage licenses={await getLicenses()} /> }
