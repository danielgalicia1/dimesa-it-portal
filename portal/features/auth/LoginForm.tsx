"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"

import { authenticate, type AuthActionState } from "./actions"

const initialState: AuthActionState = { message: null }

export function LoginForm() {
  const [state, action, pending] = useActionState(authenticate, initialState)

  return (
    <Card
      className="w-full max-w-md"
      title="Acceso al portal"
      description="Usa tu cuenta autorizada de DIMESA IT Portal. El primer registro del entorno inicializa al administrador."
    >
      <form action={action} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-foreground">
          Nombre
          <input
            name="displayName"
            type="text"
            autoComplete="name"
            className="mt-2 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-slate-950 caret-slate-950 shadow-inner outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400/30"
          />
        </label>

        <label className="block text-sm font-medium text-foreground">
          Correo electrónico
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="mt-2 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-slate-950 caret-slate-950 shadow-inner outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400/30"
          />
        </label>

        <label className="block text-sm font-medium text-foreground">
          Contraseña
          <input
            required
            minLength={10}
            name="password"
            type="password"
            autoComplete="current-password"
            className="mt-2 h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 text-slate-950 caret-slate-950 shadow-inner outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400/30"
          />
        </label>

        {state.message ? (
          <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200" role="alert">
            {state.message}
          </p>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <Button name="intent" value="sign-in" type="submit" disabled={pending}>
            Iniciar sesión
          </Button>
          <Button name="intent" value="sign-up" type="submit" variant="outline" disabled={pending}>
            Crear cuenta inicial
          </Button>
        </div>
      </form>
    </Card>
  )
}
