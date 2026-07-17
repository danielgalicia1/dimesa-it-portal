"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Asset, AssetAssignment, AssetCatalogs } from "@/types/asset"

import { initialAssetActionState } from "./action-state"
import { assignmentAction } from "./actions"

interface AssignmentFormProps {
  asset: Asset
  assignment: AssetAssignment | null
  catalogs: AssetCatalogs
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

export function AssignmentForm({ asset, assignment, catalogs }: AssignmentFormProps) {
  const [state, action, pending] = useActionState(assignmentAction, initialAssetActionState)

  if (assignment) {
    return (
      <Card title="Cerrar asignación" description={`Asignado actualmente a ${assignment.personName}.`}>
        <form action={action} className="space-y-4">
          <input type="hidden" name="intent" value="close" />
          <input type="hidden" name="assignmentId" value={assignment.id} />
          <input type="hidden" name="assetCode" value={asset.code} />
          <label className="block text-sm font-medium text-foreground">
            Resultado
            <select name="closeStatus" className={inputClassName} defaultValue="returned">
              <option value="returned">Devuelto y disponible</option>
              <option value="reassigned">Iniciar reasignación</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-foreground">
            Motivo de cierre
            <textarea required name="closeReason" rows={3} className={`${inputClassName} h-auto py-3`} />
          </label>
          {state.message ? <p className="text-sm text-red-200" role="alert">{state.message}</p> : null}
          <Button type="submit" disabled={pending}>{pending ? "Procesando..." : "Cerrar asignación"}</Button>
        </form>
      </Card>
    )
  }

  if (asset.status !== "available") {
    return <p className="text-sm text-muted-foreground">El activo debe estar Disponible para poder asignarse.</p>
  }

  return (
    <Card title="Asignar activo" description="La asignación cambia automáticamente el estado y genera Historial.">
      <form action={action} className="space-y-4">
        <input type="hidden" name="intent" value="assign" />
        <input type="hidden" name="assetId" value={asset.id} />
        <input type="hidden" name="assetCode" value={asset.code} />
        <label className="block text-sm font-medium text-foreground">
          Usuario
          <select required name="personId" defaultValue="" className={inputClassName}>
            <option value="" disabled>Selecciona un usuario</option>
            {catalogs.people.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-foreground">
          Ubicación de asignación
          <select name="locationId" defaultValue={asset.locationId ?? ""} className={inputClassName}>
            <option value="">Sin ubicación adicional</option>
            {catalogs.locations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-foreground">
          Notas
          <textarea name="notes" rows={3} className={`${inputClassName} h-auto py-3`} />
        </label>
        {state.message ? <p className="text-sm text-red-200" role="alert">{state.message}</p> : null}
        <Button type="submit" disabled={pending}>{pending ? "Asignando..." : "Asignar activo"}</Button>
      </form>
    </Card>
  )
}
