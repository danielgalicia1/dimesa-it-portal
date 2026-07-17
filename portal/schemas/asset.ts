import { z } from "zod"

const optionalUuid = z
  .union([z.guid(), z.literal("")])
  .transform((value) => value || null)

const optionalDate = z
  .union([z.iso.date(), z.literal("")])
  .transform((value) => value || null)

const optionalMoney = z.preprocess(
  (value) => value === "" || value === null ? null : Number(value),
  z.number().nonnegative().nullable()
)

export const assetFormSchema = z.object({
  id: optionalUuid.optional(),
  inventoryNumber: z.string().trim().min(3).max(40),
  name: z.string().trim().min(3).max(160),
  assetTypeId: z.guid(),
  brand: z.string().trim().min(1).max(100),
  model: z.string().trim().min(1).max(120),
  serialNumber: z.string().trim().max(120).optional().transform((value) => value || null),
  locationId: optionalUuid.optional().transform((value) => value ?? null),
  areaId: optionalUuid.optional().transform((value) => value ?? null),
  acquisitionProviderId: optionalUuid,
  acquiredOn: optionalDate,
  acquisitionCost: optionalMoney,
  processor: z.string().trim().max(160).optional().transform((value) => value || null),
  ramGb: z.preprocess(
    (value) => value === "" || value === null ? null : Number(value),
    z.number().int().nonnegative().nullable()
  ),
  storage: z.string().trim().max(160).optional().transform((value) => value || null),
  operatingSystem: z.string().trim().max(160).optional().transform((value) => value || null),
  ipAddress: z.string().trim().max(64).optional().transform((value) => value || null),
})

export const assignmentSchema = z.object({
  assetId: z.guid(),
  assetCode: z.string().trim().min(1),
  personId: z.guid(),
  locationId: optionalUuid,
  notes: z.string().trim().max(1000).optional().transform((value) => value || null),
})

export const closeAssignmentSchema = z.object({
  assignmentId: z.guid(),
  assetCode: z.string().trim().min(1),
  closeStatus: z.enum(["returned", "reassigned"]),
  closeReason: z.string().trim().min(3).max(1000),
})

export const maintenanceSchema = z.object({
  assetId: z.guid(),
  assetCode: z.string().trim().min(1),
  type: z.enum(["preventive", "corrective"]),
  reason: z.string().trim().min(5).max(2000),
  providerId: optionalUuid,
  expectedReturnOn: optionalDate,
})

export const closeMaintenanceSchema = z.object({
  maintenanceId: z.guid(),
  assetCode: z.string().trim().min(1),
  diagnosis: z.string().trim().min(5).max(3000),
  workPerformed: z.string().trim().min(5).max(3000),
  resultStatus: z.enum(["available", "assigned", "in_operation"]),
  cost: optionalMoney,
  nextMaintenanceOn: optionalDate,
})

export const retireAssetSchema = z.object({
  assetId: z.guid(),
  assetCode: z.string().trim().min(1),
  reason: z.enum([
    "obsolescence",
    "irreparable_damage",
    "theft",
    "sale",
    "donation",
    "other",
  ]),
  notes: z.string().trim().max(2000).optional().transform((value) => value || null),
  confirmation: z.literal("on", { error: "Confirma que la baja del activo será definitiva." }),
})

export const operationPlacementSchema = z.object({
  assetId: z.guid(),
  assetCode: z.string().trim().min(1),
  locationId: z.guid("Selecciona una ubicación operativa."),
  areaId: z.guid("Selecciona el área responsable."),
  notes: z.string().trim().max(2000).optional().transform((value) => value || null),
})

export const operationRemovalSchema = z.object({
  assetId: z.guid(),
  assetCode: z.string().trim().min(1),
  reason: z.string().trim().min(5, "Registra el motivo del retiro de operación.").max(2000),
})

export type AssetFormInput = z.infer<typeof assetFormSchema>
export type AssignmentInput = z.infer<typeof assignmentSchema>
export type CloseAssignmentInput = z.infer<typeof closeAssignmentSchema>
export type MaintenanceInput = z.infer<typeof maintenanceSchema>
export type CloseMaintenanceInput = z.infer<typeof closeMaintenanceSchema>
export type RetireAssetInput = z.infer<typeof retireAssetSchema>
export type OperationPlacementInput = z.infer<typeof operationPlacementSchema>
export type OperationRemovalInput = z.infer<typeof operationRemovalSchema>
