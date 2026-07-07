"use client"

import { useContext } from "react"

import { AssetContext } from "@/providers/AssetProvider"

export function useAssets() {
  const context = useContext(AssetContext)

  if (!context) {
    throw new Error("useAssets must be used within an AssetProvider")
  }

  return context
}
