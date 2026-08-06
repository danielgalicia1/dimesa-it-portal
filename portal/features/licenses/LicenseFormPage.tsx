import { AppLayout } from "@/components/layout/AppLayout"
import { PageHeader } from "@/components/ui/PageHeader"
import type { License } from "@/types/license"
import { LicenseForm } from "./LicenseForm"
export function LicenseFormPage({ license, providers }: { license?: License; providers: readonly { id: string; name: string }[] }) { return <AppLayout><div className="mx-auto max-w-[1000px] px-6 py-10"><PageHeader title={license ? `Editar ${license.product}` : "Nueva Licencia o Servicio"} description="Registra vigencia, periodicidad e importe del contrato." /><div className="mt-8"><LicenseForm license={license} providers={providers} /></div></div></AppLayout> }
