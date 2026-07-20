"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"

import { initialProviderActionState } from "./action-state"
import { setProviderActiveAction } from "./actions"

interface ProviderStatusFormProps {
  id: string
  active: boolean
}

export function ProviderStatusForm({ id, active }: ProviderStatusFormProps) {
  const [state, action, pending] = useActionState(setProviderActiveAction, initialProviderActionState)

  return (
    <form action={action} className="space-y-1">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="active" value={String(!active)} />
      <Button type="submit" size="sm" variant={active ? "destructive" : "outline"} disabled={pending}>
        {pending ? "Guardando..." : active ? "Desactivar" : "Reactivar"}
      </Button>
      {state.message ? <p className="max-w-48 text-xs text-red-300" role="alert">{state.message}</p> : null}
    </form>
  )
}
