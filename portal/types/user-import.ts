export type UserImportRowStatus = "new" | "update" | "unchanged" | "duplicate" | "error"

export interface UserImportRow {
  readonly rowNumber: number
  readonly targetPersonId: string | null
  readonly employeeNumber: string
  readonly fullName: string
  readonly email: string | null
  readonly areaId: string | null
  readonly area: string | null
  readonly locationId: string | null
  readonly location: string | null
  readonly status: UserImportRowStatus
  readonly issues: readonly string[]
}

export interface UserImportPreview {
  readonly fileName: string
  readonly fileSha256: string
  readonly rows: readonly UserImportRow[]
  readonly totalRows: number
  readonly validRows: number
  readonly newRows: number
  readonly updatedRows: number
  readonly unchangedRows: number
  readonly duplicateRows: number
  readonly errorRows: number
  readonly canImport: boolean
  readonly message: string | null
}

export interface UserImportBatch {
  readonly id: string
  readonly fileName: string
  readonly importedBy: string
  readonly totalRows: number
  readonly createdCount: number
  readonly updatedCount: number
  readonly unchangedCount: number
  readonly createdAt: string
}

export interface UserImportActionResult {
  readonly success: boolean
  readonly message: string
  readonly preview?: UserImportPreview
  readonly batchId?: string
  readonly createdCount?: number
}

export interface UserImportRequest {
  readonly fileName: string
  readonly csvText: string
}
