import { CalendarClock, Eye, Pencil, Plus } from "lucide-react"
import Link from "next/link"
import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { EmptyState } from "@/components/ui/EmptyState"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import type { License } from "@/types/license"
import { cycleLabels, kindLabels } from "@/types/license"

function due(license: License) { return license.nextPaymentOn ?? license.expiresOn }
function tone(license: License) { const date = due(license); if (!license.active) return "neutral" as const; if (!date) return "success" as const; const days = Math.ceil((new Date(`${date}T12:00:00`).getTime() - Date.now()) / 86400000); return days < 0 ? "critical" as const : days <= license.noticeDays ? "warning" as const : "success" as const }
function label(license: License) { const date = due(license); if (!license.active) return "Inactivo"; if (!date) return "Vigente"; const days = Math.ceil((new Date(`${date}T12:00:00`).getTime() - Date.now()) / 86400000); return days < 0 ? "Vencido" : days <= license.noticeDays ? "Por vencer" : "Vigente" }

export function LicensesPage({ licenses }: { licenses: readonly License[] }) {
  return <AppLayout><div className="mx-auto w-full max-w-[1440px] px-6 py-10">
    <PageHeader title="Licencias y Servicios" description="Controla pagos, vigencias y renovaciones recurrentes." actions={<Button asChild size="lg"><Link href="/licenses/new"><Plus />Nuevo registro</Link></Button>} />
    <Card className="mt-8">
      {licenses.length === 0 ? <EmptyState title="Sin licencias o servicios" description="Registra el primer contrato recurrente." icon={<CalendarClock />} /> : <div className="overflow-x-auto"><table className="w-full min-w-[1000px] text-left text-sm"><thead><tr className="border-b border-white/10 text-muted-foreground"><th className="p-3">Producto</th><th className="p-3">Proveedor</th><th className="p-3">Periodicidad</th><th className="p-3">Importe</th><th className="p-3">Próximo pago/vencimiento</th><th className="p-3">Estado</th><th className="p-3 text-right">Acciones</th></tr></thead><tbody>
        {licenses.map((item) => <tr key={item.id} className="border-b border-white/10 last:border-0"><td className="p-3"><Link className="font-medium hover:text-blue-300" href={`/licenses/${item.id}`}>{item.product}</Link><p className="text-xs text-muted-foreground">{kindLabels[item.kind]} · {item.modality}</p></td><td className="p-3 text-muted-foreground">{item.provider ?? "Sin proveedor"}</td><td className="p-3">{cycleLabels[item.billingCycle]}</td><td className="p-3">{item.amount === null ? "Sin importe" : `${item.currency} ${item.amount.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}</td><td className="p-3">{due(item) ?? "Sin fecha"}</td><td className="p-3"><StatusBadge tone={tone(item)}>{label(item)}</StatusBadge></td><td className="p-3"><div className="flex justify-end gap-2"><Button asChild size="sm" variant="outline"><Link href={`/licenses/${item.id}`}><Eye />Consultar</Link></Button><Button asChild size="sm" variant="outline"><Link href={`/licenses/${item.id}/edit`}><Pencil />Editar</Link></Button></div></td></tr>)}
      </tbody></table></div>}
    </Card>
  </div></AppLayout>
}
