import { assets as mockAssets } from "@/features/assets/mock-data"
import type { Asset } from "@/types/asset"

export function getAssets(): readonly Asset[] {
  return mockAssets
}
