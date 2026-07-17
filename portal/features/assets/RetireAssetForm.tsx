"use client"

import { AlertTriangle } from "lucide-react"
import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Asset } from "@/types/asset"

import { initialAssetActionState } from "./action-state"
import { retireAssetAction } from "./actions"

export const retirementReasonLabels: Record<string, string> = {
  obsolescence: "Obsolescencia",
  irreparable_damage: "Daño irreparable",
  theft: "Robo",
  sale: "Venta",
  donation: "Donación",
  other: "Otro",
}

interface RetireAssetFormProps {
  asset: Asset
  hasActiveAssignment: boolean
  hasActiveMaintenance: boolean
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-red-400/50 focus:ring-2 focus:ring-red-400/20"

export function RetireAssetForm({ asset, hasActiveAssignment, hasActiveMaintenance }: RetireAssetFormProps) {
  const [state, action, pending] = useActionState(retireAssetAction, initialAssetActionState)
  const blocker = hasActiveAssignment
    ? "Cierra la asignación vigente antes de dar de baja este activo."
    : hasActiveMaintenance
      ? "Cierra el mantenimiento vigente antes de dar de baja este activo."
      : null

  if (blocker) {
    return (
      <Card className="border-amber-500/30" title="Baja no disponible">
        <p className="flex items-start gap-2 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {blocker}
        </p>
      </Card>
    )
  }

  return (
    <Card
      className="border-red-500/30"
      title="Dar de baja definitivamente"
      description="El activo permanecerá en el inventario y en el Historial, pero no podrá volver a utilizarse."
    >
      <form action={action} className="space-y-4">
        <input type="hidden" name="assetId" value={asset.id} />
        <input type="hidden" name="assetCode" value={asset.code} />
        <label className="block text-sm font-medium text-foreground">
          Motivo de baja
          <select required name="reason" defaultValue="" className={inputClassName}>
            <option value="" disabled>Selecciona un motivo</option>
            {Object.entries(retirementReasonLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-foreground">
          Observaciones
          <textarea name="notes" rows={3} className={`${inputClassName} h-auto py-3`} />
        </label>
        <label className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-100">
          <input required type="checkbox" name="confirmation" className="mt-0.5 size-4" />
          Confirmo que revisé el activo y que la baja será definitiva.
        </label>
        {state.message ? <p className="text-sm text-red-200" role="alert">{state.message}</p> : null}
        <Button type="submit" variant="destructive" disabled={pending}>
          {pending ? "Procesando baja..." : "Dar de baja el activo"}
        </Button>
      </form>
    </Card>
  )
}
