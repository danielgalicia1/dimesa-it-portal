import type { Enums, Json } from "@/types/database"

export type AssetStatus = Enums<"asset_status">
type AssignmentStatus = Enums<"assignment_status">
type MaintenanceStatus = Enums<"maintenance_status">
type MaintenanceType = Enums<"maintenance_type">

export interface Asset {
  readonly id: string
  readonly code: string
  readonly name: string
  readonly typeId: string
  readonly type: string
  readonly brand: string
  readonly model: string
  readonly serialNumber: string | null
  readonly status: AssetStatus
  readonly locationId: string | null
  readonly location: string
  readonly areaId: string | null
  readonly area: string | null
  readonly providerId: string | null
  readonly provider: string | null
  readonly acquiredOn: string | null
  readonly acquisitionCost: number | null
  readonly operationNotes: string | null
  readonly retirementReason: string | null
  readonly retirementNotes: string | null
  readonly retiredAt: string | null
  readonly retiredBy: string | null
  readonly technicalProfile: Json
  readonly responsibleId: string | null
  readonly responsible: string
}
export interface AssetCatalogItem {
  readonly id: string
  readonly name: string
}

export interface AssetCatalogs {
  readonly assetTypes: readonly AssetCatalogItem[]
  readonly locations: readonly AssetCatalogItem[]
  readonly areas: readonly AssetCatalogItem[]
  readonly providers: readonly AssetCatalogItem[]
  readonly people: readonly AssetCatalogItem[]
}

export interface AssetAssignment {
  readonly id: string
  readonly personId: string
  readonly personName: string
  readonly locationId: string | null
  readonly assignedAt: string
  readonly status: AssignmentStatus
  readonly returnedAt: string | null
  readonly closeReason: string | null
  readonly notes: string | null
}

export interface AssetMaintenance {
  readonly id: string
  readonly type: MaintenanceType
  readonly status: MaintenanceStatus
  readonly previousStatus: AssetStatus
  readonly requestedAt: string
  readonly startedAt: string | null
  readonly expectedReturnOn: string | null
  readonly closedAt: string | null
  readonly reason: string
  readonly diagnosis: string | null
  readonly workPerformed: string | null
  readonly providerId: string | null
  readonly providerName: string | null
  readonly cost: number | null
  readonly resultStatus: AssetStatus | null
  readonly nextMaintenanceOn: string | null
}

export interface AssetHistoryEvent {
  readonly id: string
  readonly eventType: string
  readonly description: string
  readonly previousStatus: AssetStatus | null
  readonly newStatus: AssetStatus | null
  readonly actorName: string
  readonly createdAt: string
}

export interface AssetExpedientData {
  readonly asset: Asset
  readonly currentAssignment: AssetAssignment | null
  readonly activeMaintenance: AssetMaintenance | null
  readonly history: readonly AssetHistoryEvent[]
}
