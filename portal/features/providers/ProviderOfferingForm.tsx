"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import {
  providerOfferingCategoryLabels,
  providerOfferingTypeLabels,
  type ProviderOffering,
  type ProviderOfferingCategory,
  type ProviderOfferingType,
} from "@/types/provider"

import { initialProviderActionState } from "./action-state"
import { saveProviderOfferingAction } from "./actions"

interface ProviderOfferingFormProps {
  providerId: string
  offering?: ProviderOffering
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

export function ProviderOfferingForm({ providerId, offering }: ProviderOfferingFormProps) {
  const [state, action, pending] = useActionState(saveProviderOfferingAction, initialProviderActionState)

  return (
    <Card title={offering ? offering.name : "Agregar producto o servicio"} description={offering?.brandPlatform ?? "Registra lo que este Proveedor suministra a TI."}>
      <form action={action} className="space-y-4">
        <input type="hidden" name="providerId" value={providerId} />
        {offering ? <input type="hidden" name="id" value={offering.id} /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Nombre
            <input required name="name" defaultValue={offering?.name} placeholder="Licencias AnyDesk" className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Tipo
            <select name="offeringType" defaultValue={offering?.offeringType ?? "product"} className={inputClassName}>
              {(Object.entries(providerOfferingTypeLabels) as [ProviderOfferingType, string][]).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-foreground">
            Marca o plataforma
            <input name="brandPlatform" defaultValue={offering?.brandPlatform ?? ""} placeholder="AnyDesk, Bitdefender, AWS..." className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Categoría
            <select name="category" defaultValue={offering?.category ?? "other"} className={inputClassName}>
              {(Object.entries(providerOfferingCategoryLabels) as [ProviderOfferingCategory, string][]).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-foreground md:col-span-2">
            Descripción
            <textarea name="description" defaultValue={offering?.description ?? ""} rows={3} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 py-2 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20" />
          </label>
          <label className="text-sm font-medium text-foreground">
            Estado
            <select name="active" defaultValue={String(offering?.active ?? true)} className={inputClassName}>
              <option value="true">Activo</option>
              <option value="false">Inactivo</option>
            </select>
          </label>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className={state.success ? "text-sm text-emerald-300" : "text-sm text-red-300"} role="status">{state.message}</p>
          <Button type="submit" disabled={pending}>{pending ? "Guardando..." : offering ? "Actualizar oferta" : "Agregar oferta"}</Button>
        </div>
      </form>
    </Card>
  )
}
