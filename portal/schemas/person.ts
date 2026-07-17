import { z } from "zod"

const optionalGuid = z
  .union([z.guid(), z.literal("")])
  .transform((value) => value || null)

export const personFormSchema = z.object({
  id: optionalGuid.optional(),
  employeeNumber: z.string().trim().max(50).optional().transform((value) => value || null),
  fullName: z.string().trim().min(3, "El nombre debe tener al menos 3 caracteres.").max(160),
  email: z
    .union([z.email("Ingresa un correo electrónico válido."), z.literal("")])
    .transform((value) => value || null),
  areaId: optionalGuid,
  locationId: optionalGuid,
})

export const personStatusSchema = z.object({
  id: z.guid(),
  active: z.enum(["true", "false"]).transform((value) => value === "true"),
})

export type PersonFormInput = z.infer<typeof personFormSchema>
export type PersonStatusInput = z.infer<typeof personStatusSchema>
