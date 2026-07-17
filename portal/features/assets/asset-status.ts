import type { StatusTone } from "@/components/ui/StatusBadge"
import type { AssetStatus } from "@/types/asset"

export const assetStatusLabels: Record<AssetStatus, string> = {
  reception: "Recepción",
  registered: "Registrado",
  preparing: "En preparación",
  available: "Disponible",
  assigned: "Asignado",
  in_operation: "En operación",
  maintenance: "En mantenimiento",
  reassignment: "En reasignación",
  replacement: "En cambio",
  retired: "Baja",
}
export const assetStatusTones: Record<AssetStatus, StatusTone> = {
  reception: "neutral",
  registered: "info",
  preparing: "warning",
  available: "success",
  assigned: "info",
  in_operation: "success",
  maintenance: "warning",
  reassignment: "warning",
  replacement: "critical",
  retired: "neutral",
}
