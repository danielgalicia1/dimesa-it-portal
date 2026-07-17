"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Asset, AssetCatalogs, AssetMaintenance } from "@/types/asset"

import { initialAssetActionState } from "./action-state"
import { maintenanceAction } from "./actions"

interface MaintenanceFormProps {
  asset: Asset
  maintenance: AssetMaintenance | null
  catalogs: AssetCatalogs
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

export function MaintenanceForm({ asset, maintenance, catalogs }: MaintenanceFormProps) {
  const [state, action, pending] = useActionState(maintenanceAction, initialAssetActionState)

  if (maintenance) {
    const returnsToOperation = maintenance.previousStatus === "in_operation"
    const hasActiveAssignment = Boolean(asset.responsibleId)

    return (
      <Card title="Cerrar mantenimiento" description={maintenance.reason}>
        <form action={action} className="space-y-4">
          <input type="hidden" name="intent" value="close" />
          <input type="hidden" name="maintenanceId" value={maintenance.id} />
          <input type="hidden" name="assetCode" value={asset.code} />
          <label className="block text-sm font-medium text-foreground">
            Diagnóstico
            <textarea required name="diagnosis" rows={3} className={`${inputClassName} h-auto py-3`} />
          </label>
          <label className="block text-sm font-medium text-foreground">
            Trabajo realizado
            <textarea required name="workPerformed" rows={3} className={`${inputClassName} h-auto py-3`} />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-foreground">
              Estado resultante
              <select
                name="resultStatus"
                defaultValue={returnsToOperation ? "in_operation" : hasActiveAssignment ? "assigned" : "available"}
                className={inputClassName}
              >
                {!hasActiveAssignment ? <option value="available">Disponible</option> : null}
                {hasActiveAssignment ? <option value="assigned">Asignado</option> : null}
                {returnsToOperation ? <option value="in_operation">En operación</option> : null}
              </select>
            </label>
            <label className="text-sm font-medium text-foreground">
              Costo (MXN)
              <input type="number" min="0" step="0.01" name="cost" className={inputClassName} />
            </label>
            <label className="text-sm font-medium text-foreground">
              Próximo mantenimiento
              <input type="date" name="nextMaintenanceOn" className={inputClassName} />
            </label>
          </div>
          {state.message ? <p className="text-sm text-red-200" role="alert">{state.message}</p> : null}
          <Button type="submit" disabled={pending}>{pending ? "Cerrando..." : "Cerrar mantenimiento"}</Button>
        </form>
      </Card>
    )
  }

  if (!["available", "assigned", "preparing", "in_operation"].includes(asset.status)) {
    return <p className="text-sm text-muted-foreground">El estado actual no permite abrir un mantenimiento.</p>
  }

  return (
    <Card title="Abrir mantenimiento" description="El estado del activo cambiará automáticamente a En mantenimiento.">
      <form action={action} className="space-y-4">
        <input type="hidden" name="intent" value="open" />
        <input type="hidden" name="assetId" value={asset.id} />
        <input type="hidden" name="assetCode" value={asset.code} />
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Tipo
            <select name="type" defaultValue="preventive" className={inputClassName}>
              <option value="preventive">Preventivo</option>
              <option value="corrective">Correctivo</option>
            </select>
          </label>
          <label className="text-sm font-medium text-foreground">
            Proveedor
            <select name="providerId" defaultValue="" className={inputClassName}>
              <option value="">Mantenimiento interno</option>
              {catalogs.providers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-foreground">
            Fecha estimada de regreso
            <input type="date" name="expectedReturnOn" className={inputClassName} />
          </label>
        </div>
        <label className="block text-sm font-medium text-foreground">
          Motivo
          <textarea required name="reason" rows={3} className={`${inputClassName} h-auto py-3`} />
        </label>
        {state.message ? <p className="text-sm text-red-200" role="alert">{state.message}</p> : null}
        <Button type="submit" disabled={pending}>{pending ? "Abriendo..." : "Abrir mantenimiento"}</Button>
      </form>
    </Card>
  )
}
