"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { ProviderContact } from "@/types/provider"

import { initialProviderActionState } from "./action-state"
import { saveProviderContactAction } from "./actions"

interface ProviderContactFormProps {
  providerId: string
  contact?: ProviderContact
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

export function ProviderContactForm({ providerId, contact }: ProviderContactFormProps) {
  const [state, action, pending] = useActionState(saveProviderContactAction, initialProviderActionState)

  return (
    <Card title={contact ? contact.name : "Agregar contacto"} description={contact?.role ?? "Contacto comercial, de soporte o facturación."}>
      <form action={action} className="space-y-4">
        <input type="hidden" name="providerId" value={providerId} />
        {contact ? <input type="hidden" name="id" value={contact.id} /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Nombre
            <input required name="name" defaultValue={contact?.name} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Función
            <input name="role" defaultValue={contact?.role ?? ""} placeholder="Comercial, soporte, facturación..." className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Correo
            <input type="email" name="email" defaultValue={contact?.email ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Teléfono
            <input name="phone" defaultValue={contact?.phone ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Estado
            <select name="active" defaultValue={String(contact?.active ?? true)} className={inputClassName}>
              <option value="true">Activo</option>
              <option value="false">Inactivo</option>
            </select>
          </label>
          <label className="mt-7 flex items-center gap-2 text-sm font-medium text-foreground">
            <input type="checkbox" name="isPrimary" defaultChecked={contact?.isPrimary ?? false} className="size-4 rounded border-white/10 bg-[#0d1117]" />
            Contacto principal
          </label>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className={state.success ? "text-sm text-emerald-300" : "text-sm text-red-300"} role="status">{state.message}</p>
          <Button type="submit" disabled={pending}>{pending ? "Guardando..." : contact ? "Actualizar contacto" : "Agregar contacto"}</Button>
        </div>
      </form>
    </Card>
  )
}
