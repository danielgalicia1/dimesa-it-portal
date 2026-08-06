import Link from "next/link"
import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import type { LicenseExpedient } from "@/types/license"
import { cycleLabels, kindLabels } from "@/types/license"
import { RenewalForm } from "./RenewalForm"

export function LicenseDetailPage({ data }: { data: LicenseExpedient }) { const l = data.license; return <AppLayout><div className="mx-auto max-w-[1100px] px-6 py-10">
  <PageHeader title={l.product} description={`${kindLabels[l.kind]} · ${cycleLabels[l.billingCycle]}`} actions={<Button asChild variant="outline"><Link href={`/licenses/${l.id}/edit`}>Editar</Link></Button>} />
  <Card className="mt-8" title="Información del contrato"><InfoGrid><InfoItem label="Proveedor" value={l.provider ?? "Sin proveedor"} /><InfoItem label="Modalidad" value={l.modality} /><InfoItem label="Cantidad" value={l.quantity} /><InfoItem label="Importe" value={l.amount === null ? "Sin importe" : `${l.currency} ${l.amount.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`} /><InfoItem label="Inicio" value={l.startsOn ?? "Sin fecha"} /><InfoItem label="Vencimiento" value={l.expiresOn ?? "Sin fecha"} /><InfoItem label="Próximo pago" value={l.nextPaymentOn ?? "Sin fecha"} /><InfoItem label="Renovación automática" value={l.autoRenew ? "Sí" : "No"} /><InfoItem label="Cuenta/contrato" value={l.accountReference ?? "Sin referencia"} /><InfoItem label="Estado" value={l.active ? "Activo" : "Inactivo"} /></InfoGrid></Card>
  <div className="mt-6"><RenewalForm licenseId={l.id} currency={l.currency} amount={l.amount} /></div>
  <Card className="mt-6" title="Historial de pagos y renovaciones">{data.renewals.length === 0 ? <p className="text-sm text-muted-foreground">Sin movimientos registrados.</p> : <div className="space-y-3">{data.renewals.map((r) => <article key={r.id} className="border-b border-white/10 pb-3 last:border-0"><p className="font-medium">{r.paidOn} · {r.amount === null ? "Importe no registrado" : `${r.currency} ${r.amount.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}</p><p className="text-sm text-muted-foreground">Periodo: {r.periodStartsOn ?? "—"} a {r.periodEndsOn ?? "—"}{r.paymentReference ? ` · ${r.paymentReference}` : ""}</p></article>)}</div>}</Card>
  <div className="mt-6"><Button asChild variant="outline"><Link href="/licenses">Volver</Link></Button></div>
  </div></AppLayout> }
