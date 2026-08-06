"use client"

import Link from "next/link"
import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { License } from "@/types/license"
import { cycleLabels, kindLabels } from "@/types/license"
import { initialLicenseState } from "./action-state"
import { saveLicenseAction } from "./actions"

const input = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground"
export function LicenseForm({ license, providers }: { license?: License; providers: readonly { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(saveLicenseAction, initialLicenseState)
  return <form action={action} className="space-y-6">
    {license ? <input type="hidden" name="id" value={license.id} /> : null}
    <Card title="Contrato recurrente" description="Datos operativos de la licencia, suscripción o servicio.">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">Producto o servicio<input required name="product" defaultValue={license?.product} placeholder="Microsoft 365, Aspel, AnyDesk..." className={input} /></label>
        <label className="text-sm">Tipo<select name="kind" defaultValue={license?.kind ?? "subscription"} className={input}>{Object.entries(kindLabels).map(([v,l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="text-sm">Modalidad<input required name="modality" defaultValue={license?.modality ?? "Por usuario"} placeholder="Por usuario, dispositivo, cuenta..." className={input} /></label>
        <label className="text-sm">Periodicidad<select name="billingCycle" defaultValue={license?.billingCycle ?? "annual"} className={input}>{Object.entries(cycleLabels).map(([v,l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="text-sm">Proveedor<select name="providerId" defaultValue={license?.providerId ?? ""} className={input}><option value="">Sin proveedor</option>{providers.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label className="text-sm">Cantidad<input type="number" min="1" name="quantity" defaultValue={license?.quantity ?? 1} className={input} /></label>
        <label className="text-sm">Importe<input type="number" min="0" step="0.01" name="amount" defaultValue={license?.amount ?? ""} className={input} /></label>
        <label className="text-sm">Moneda<input name="currency" maxLength={3} defaultValue={license?.currency ?? "MXN"} className={input} /></label>
        <label className="text-sm">Inicio<input type="date" name="startsOn" defaultValue={license?.startsOn ?? ""} className={input} /></label>
        <label className="text-sm">Vencimiento<input type="date" name="expiresOn" defaultValue={license?.expiresOn ?? ""} className={input} /></label>
        <label className="text-sm">Próximo pago<input type="date" name="nextPaymentOn" defaultValue={license?.nextPaymentOn ?? ""} className={input} /></label>
        <label className="text-sm">Avisar con anticipación (días)<input type="number" min="0" max="365" name="noticeDays" defaultValue={license?.noticeDays ?? 30} className={input} /></label>
        <label className="text-sm">Cuenta o contrato<input name="accountReference" defaultValue={license?.accountReference ?? ""} className={input} /></label>
        <label className="text-sm">Estado<select name="active" defaultValue={String(license?.active ?? true)} className={input}><option value="true">Activo</option><option value="false">Inactivo</option></select></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="autoRenew" defaultChecked={license?.autoRenew} />Renovación automática</label>
        <label className="text-sm md:col-span-2">Notas<textarea name="notes" defaultValue={license?.notes ?? ""} rows={3} className={`${input} h-auto py-2`} /></label>
      </div>
    </Card>
    {state.message ? <p className="text-sm text-red-300">{state.message}</p> : null}
    <div className="flex justify-end gap-3"><Button asChild variant="outline"><Link href={license ? `/licenses/${license.id}` : "/licenses"}>Cancelar</Link></Button><Button disabled={pending}>{pending ? "Guardando..." : "Guardar"}</Button></div>
  </form>
}
