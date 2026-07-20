"use client"

import { useContext } from "react"

import { ProviderCatalogContext } from "@/providers/ProviderCatalogProvider"

export function useProviders() {
  const context = useContext(ProviderCatalogContext)
  if (!context) throw new Error("useProviders must be used within a ProviderCatalogProvider")
  return context
}
