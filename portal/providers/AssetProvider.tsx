"use client"

import { createContext, useState, type ReactNode } from "react"

import type { Asset } from "@/types/asset"

interface AssetContextValue {
  assets: readonly Asset[]
  source: "Supabase PostgreSQL"
}

export const AssetContext = createContext<AssetContextValue | null>(null)

interface AssetProviderProps {
  children: ReactNode
  initialAssets: readonly Asset[]
}

export function AssetProvider({ children, initialAssets }: AssetProviderProps) {
  const [assets] = useState<readonly Asset[]>(initialAssets)

  return (
    <AssetContext.Provider value={{ assets, source: "Supabase PostgreSQL" }}>
      {children}
    </AssetContext.Provider>
  )
}
