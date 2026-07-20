"use client"

import Link from "next/link"
import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Provider } from "@/types/provider"

import { initialProviderActionState } from "./action-state"
import { saveProviderAction } from "./actions"

interface ProviderFormProps {
  provider?: Provider
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

export function ProviderForm({ provider }: ProviderFormProps) {
  const [state, action, pending] = useActionState(saveProviderAction, initialProviderActionState)

  return (
    <form action={action} className="space-y-6">
      {provider ? <input type="hidden" name="id" value={provider.id} /> : null}
      <Card title="Información del Proveedor" description="Datos generales de la empresa que suministra productos o servicios a TI.">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Nombre comercial
            <input required name="name" defaultValue={provider?.name} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Razón social
            <input name="legalName" defaultValue={provider?.legalName ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            RFC
            <input name="taxId" defaultValue={provider?.taxId ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Correo general
            <input type="email" name="email" defaultValue={provider?.email ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Teléfono general
            <input name="phone" defaultValue={provider?.phone ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Sitio web
            <input type="url" name="website" defaultValue={provider?.website ?? ""} placeholder="https://" className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground md:col-span-2">
            Notas operativas
            <textarea name="notes" defaultValue={provider?.notes ?? ""} rows={5} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 py-2 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20" />
          </label>
        </div>
      </Card>

      {state.message ? (
        <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200" role="alert">{state.message}</p>
      ) : null}

      <div className="flex flex-wrap justify-end gap-3">
        <Button asChild type="button" variant="outline"><Link href={provider ? `/providers/${provider.id}` : "/providers"}>Cancelar</Link></Button>
        <Button type="submit" disabled={pending}>{pending ? "Guardando..." : "Guardar Proveedor"}</Button>
      </div>
    </form>
  )
}
