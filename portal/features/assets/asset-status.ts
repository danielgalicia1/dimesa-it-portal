import type { StatusTone } from "@/components/ui/StatusBadge"
import type { AssetStatus } from "@/types/asset"

export const assetStatusTones: Record<AssetStatus, StatusTone> = {
  Disponible: "success",
  Asignado: "info",
  Mantenimiento: "warning",
}
