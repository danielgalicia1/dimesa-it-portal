"use client"

import { AlertTriangle } from "lucide-react"
import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Asset, AssetCatalogs } from "@/types/asset"

import { initialAssetActionState } from "./action-state"
import { operationAction } from "./actions"

interface OperationFormProps {
  asset: Asset
  catalogs: AssetCatalogs
  hasActiveAssignment: boolean
  hasActiveMaintenance: boolean
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
const allowedStatuses = ["registered", "preparing", "available", "in_operation"]

export function OperationForm({ asset, catalogs, hasActiveAssignment, hasActiveMaintenance }: OperationFormProps) {
  const [placementState, placementAction, placementPending] = useActionState(operationAction, initialAssetActionState)
  const [removalState, removalAction, removalPending] = useActionState(operationAction, initialAssetActionState)

  if (hasActiveAssignment) {
    return (
      <Card className="border-amber-500/30" title="Operación no disponible">
        <p className="flex items-start gap-2 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          El activo tiene una asignación personal vigente. Ciérrala antes de colocarlo en operación compartida.
        </p>
      </Card>
    )
  }

  if (hasActiveMaintenance) {
    return <p className="text-sm text-muted-foreground">Cierra el mantenimiento antes de actualizar la ubicación operativa.</p>
  }

  if (!allowedStatuses.includes(asset.status)) {
    return <p className="text-sm text-muted-foreground">El estado actual no permite poner este activo en operación.</p>
  }

  const isOperating = asset.status === "in_operation"

  return (
    <div className="space-y-5">
      <Card
        title={isOperating ? "Actualizar ubicación operativa" : "Poner en operación"}
        description={isOperating
          ? "Registra un cambio de ubicación o área sin asignar el activo a una persona."
          : "Utiliza este proceso para activos compartidos, copiadoras, red e infraestructura."}
      >
        <form action={placementAction} className="space-y-4">
          <input type="hidden" name="intent" value="place" />
          <input type="hidden" name="assetId" value={asset.id} />
          <input type="hidden" name="assetCode" value={asset.code} />
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-foreground">
              Ubicación
              <select required name="locationId" defaultValue={asset.locationId ?? ""} className={inputClassName}>
                <option value="" disabled>Selecciona una ubicación</option>
                {catalogs.locations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium text-foreground">
              Área responsable
              <select required name="areaId" defaultValue={asset.areaId ?? ""} className={inputClassName}>
                <option value="" disabled>Selecciona un área</option>
                {catalogs.areas.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
          </div>
          <label className="block text-sm font-medium text-foreground">
            Observaciones
            <textarea name="notes" rows={3} defaultValue={asset.operationNotes ?? ""} className={`${inputClassName} h-auto py-3`} />
          </label>
          {placementState.message ? <p className="text-sm text-red-200" role="alert">{placementState.message}</p> : null}
          <Button type="submit" disabled={placementPending}>
            {placementPending ? "Guardando..." : isOperating ? "Actualizar operación" : "Poner en operación"}
          </Button>
        </form>
      </Card>

      {isOperating ? (
        <Card
          className="border-amber-500/30"
          title="Retirar de operación"
          description="El activo regresará a Disponible y podrá asignarse posteriormente a una persona."
        >
          <form action={removalAction} className="space-y-4">
            <input type="hidden" name="intent" value="remove" />
            <input type="hidden" name="assetId" value={asset.id} />
            <input type="hidden" name="assetCode" value={asset.code} />
            <label className="block text-sm font-medium text-foreground">
              Motivo del retiro
              <textarea required name="reason" rows={3} className={`${inputClassName} h-auto py-3`} />
            </label>
            {removalState.message ? <p className="text-sm text-red-200" role="alert">{removalState.message}</p> : null}
            <Button type="submit" variant="outline" disabled={removalPending}>
              {removalPending ? "Procesando..." : "Retirar de operación"}
            </Button>
          </form>
        </Card>
      ) : null}
    </div>
  )
}
