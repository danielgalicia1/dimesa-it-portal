"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"

import { initialUserActionState } from "./action-state"
import { setUserActiveAction } from "./actions"

interface UserStatusFormProps {
  id: string
  active: boolean
}

export function UserStatusForm({ id, active }: UserStatusFormProps) {
  const [state, action, pending] = useActionState(setUserActiveAction, initialUserActionState)

  return (
    <form action={action} className="space-y-1">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="active" value={String(!active)} />
      <Button type="submit" size="sm" variant={active ? "destructive" : "outline"} disabled={pending}>
        {pending ? "Guardando..." : active ? "Desactivar" : "Reactivar"}
      </Button>
      {state.message ? <p className="max-w-40 text-xs text-red-300" role="alert">{state.message}</p> : null}
    </form>
  )
}
