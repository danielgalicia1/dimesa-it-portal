"use client"

import Link from "next/link"
import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Person, PersonCatalogs } from "@/types/person"

import { initialUserActionState } from "./action-state"
import { saveUserAction } from "./actions"

interface UserFormProps {
  user?: Person
  catalogs: PersonCatalogs
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

export function UserForm({ user, catalogs }: UserFormProps) {
  const [state, action, pending] = useActionState(saveUserAction, initialUserActionState)

  return (
    <form action={action} className="space-y-6">
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <Card title="Información del usuario" description="Datos de la persona que podrá recibir Activos TI.">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Nombre completo
            <input required name="fullName" defaultValue={user?.fullName} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Número de empleado
            <input name="employeeNumber" defaultValue={user?.employeeNumber ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Correo electrónico
            <input type="email" name="email" defaultValue={user?.email ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Área
            <select name="areaId" defaultValue={user?.areaId ?? ""} className={inputClassName}>
              <option value="">Sin área</option>
              {catalogs.areas.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-foreground">
            Ubicación habitual
            <select name="locationId" defaultValue={user?.locationId ?? ""} className={inputClassName}>
              <option value="">Sin ubicación</option>
              {catalogs.locations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
        </div>
      </Card>

      {state.message ? (
        <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap justify-end gap-3">
        <Button asChild type="button" variant="outline"><Link href="/users">Cancelar</Link></Button>
        <Button type="submit" disabled={pending}>{pending ? "Guardando..." : "Guardar usuario"}</Button>
      </div>
    </form>
  )
}
