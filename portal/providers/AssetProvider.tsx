"use client"

import { createContext, useState, type ReactNode } from "react"

import { getAssets } from "@/services/asset.service"
import type { Asset } from "@/types/asset"

interface AssetContextValue {
  assets: readonly Asset[]
  source: "Datos simulados"
}

export const AssetContext = createContext<AssetContextValue | null>(null)

interface AssetProviderProps {
  children: ReactNode
}

export function AssetProvider({ children }: AssetProviderProps) {
  const [assets] = useState<readonly Asset[]>(getAssets)

  return (
    <AssetContext.Provider value={{ assets, source: "Datos simulados" }}>
      {children}
    </AssetContext.Provider>
  )
}
