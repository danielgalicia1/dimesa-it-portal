export type AssetStatus = "Disponible" | "Asignado" | "Mantenimiento"

export interface Asset {
  readonly code: string
  readonly name: string
  readonly type: string
  readonly status: AssetStatus
  readonly responsible: string
}
