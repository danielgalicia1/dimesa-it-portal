"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { initialLicenseState } from "./action-state"
import { addRenewalAction } from "./actions"

const input = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground"
export function RenewalForm({ licenseId, currency, amount }: { licenseId: string; currency: string; amount: number | null }) {
  const [state, action, pending] = useActionState(addRenewalAction, initialLicenseState)
  return <Card title="Registrar pago o renovación"><form action={action} className="grid gap-4 md:grid-cols-2">
    <input type="hidden" name="licenseId" value={licenseId} />
    <label className="text-sm">Fecha de pago<input required type="date" name="paidOn" className={input} /></label>
    <label className="text-sm">Importe<input type="number" min="0" step="0.01" name="amount" defaultValue={amount ?? ""} className={input} /></label>
    <label className="text-sm">Moneda<input name="currency" defaultValue={currency} maxLength={3} className={input} /></label>
    <label className="text-sm">Referencia<input name="paymentReference" className={input} /></label>
    <label className="text-sm">Inicio del periodo<input type="date" name="periodStartsOn" className={input} /></label>
    <label className="text-sm">Fin del periodo<input type="date" name="periodEndsOn" className={input} /></label>
    <label className="text-sm md:col-span-2">Notas<textarea name="notes" rows={2} className={`${input} h-auto py-2`} /></label>
    <div className="flex items-center justify-end gap-3 md:col-span-2"><span className={state.success ? "text-sm text-emerald-300" : "text-sm text-red-300"}>{state.message}</span><Button disabled={pending}>{pending ? "Registrando..." : "Registrar"}</Button></div>
  </form></Card>
}
