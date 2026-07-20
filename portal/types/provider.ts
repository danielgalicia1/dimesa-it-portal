export type ProviderOfferingType = "product" | "license_subscription" | "service"

export type ProviderOfferingCategory =
  | "computer_equipment"
  | "accessories"
  | "consumables"
  | "software"
  | "cybersecurity"
  | "cloud"
  | "support"
  | "other"

export interface ProviderContact {
  readonly id: string
  readonly providerId: string
  readonly name: string
  readonly role: string | null
  readonly email: string | null
  readonly phone: string | null
  readonly isPrimary: boolean
  readonly active: boolean
}

export interface ProviderOffering {
  readonly id: string
  readonly providerId: string
  readonly name: string
  readonly offeringType: ProviderOfferingType
  readonly brandPlatform: string | null
  readonly category: ProviderOfferingCategory
  readonly description: string | null
  readonly active: boolean
}

export interface ProviderRelationCounts {
  readonly assets: number
  readonly maintenances: number
  readonly licenses: number
  readonly warranties: number
}

export interface Provider {
  readonly id: string
  readonly name: string
  readonly legalName: string | null
  readonly taxId: string | null
  readonly email: string | null
  readonly phone: string | null
  readonly website: string | null
  readonly notes: string | null
  readonly active: boolean
  readonly contacts: readonly ProviderContact[]
  readonly offerings: readonly ProviderOffering[]
  readonly relations: ProviderRelationCounts
}

export interface ProviderRelatedAsset {
  readonly id: string
  readonly code: string
  readonly name: string
  readonly status: string
}

export interface ProviderRelatedMaintenance {
  readonly id: string
  readonly assetCode: string
  readonly assetName: string
  readonly type: string
  readonly status: string
  readonly reason: string
}

export interface ProviderRelatedLicense {
  readonly id: string
  readonly product: string
  readonly modality: string
  readonly active: boolean
  readonly expiresOn: string | null
}

export interface ProviderRelatedWarranty {
  readonly id: string
  readonly assetCode: string
  readonly assetName: string
  readonly warrantyType: string
  readonly expiresOn: string
}

export interface ProviderExpedientData {
  readonly provider: Provider
  readonly assets: readonly ProviderRelatedAsset[]
  readonly maintenances: readonly ProviderRelatedMaintenance[]
  readonly licenses: readonly ProviderRelatedLicense[]
  readonly warranties: readonly ProviderRelatedWarranty[]
}

export const providerOfferingTypeLabels: Record<ProviderOfferingType, string> = {
  product: "Producto",
  license_subscription: "Licencia/Suscripción",
  service: "Servicio",
}

export const providerOfferingCategoryLabels: Record<ProviderOfferingCategory, string> = {
  computer_equipment: "Equipo de cómputo",
  accessories: "Accesorios",
  consumables: "Consumibles",
  software: "Software",
  cybersecurity: "Ciberseguridad",
  cloud: "Nube",
  support: "Soporte",
  other: "Otra",
}
