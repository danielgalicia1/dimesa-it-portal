"use client"

import { Eye, EyeOff } from "lucide-react"
import { useActionState, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"

import { authenticate, type AuthActionState } from "./actions"

const initialState: AuthActionState = { message: null }

export function LoginForm() {
  const [state, action, pending] = useActionState(authenticate, initialState)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Card
      className="w-full max-w-md"
      title="Acceso al portal"
      description="Usa tu cuenta autorizada de DIMESA IT Portal. El primer registro del entorno inicializa al superadministrador."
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

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-foreground">
            Contraseña
          </label>
          <div className="relative mt-2">
            <input
              required
              id="password"
              minLength={10}
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              aria-describedby="password-requirements"
              className="h-10 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 pr-11 text-slate-950 caret-slate-950 shadow-inner outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
            </button>
          </div>
          <p id="password-requirements" className="mt-2 text-xs text-muted-foreground">
            Mínimo 10 caracteres, con una mayúscula, una minúscula y un número.
          </p>
        </div>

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
