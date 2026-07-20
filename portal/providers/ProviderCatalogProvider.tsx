"use client"

import { createContext, type ReactNode } from "react"

import type { Provider } from "@/types/provider"

interface ProviderCatalogContextValue {
  providers: readonly Provider[]
  source: "Supabase PostgreSQL"
}

export const ProviderCatalogContext = createContext<ProviderCatalogContextValue | null>(null)

interface ProviderCatalogProviderProps {
  children: ReactNode
  initialProviders: readonly Provider[]
}

export function ProviderCatalogProvider({ children, initialProviders }: ProviderCatalogProviderProps) {
  return (
    <ProviderCatalogContext.Provider value={{ providers: initialProviders, source: "Supabase PostgreSQL" }}>
      {children}
    </ProviderCatalogContext.Provider>
  )
}
