import { z } from "zod"

const optionalGuid = z
  .union([z.guid(), z.literal("")])
  .transform((value) => value || null)

const optionalEmail = z
  .union([z.email("Ingresa un correo electrónico válido."), z.literal("")])
  .transform((value) => value || null)

const optionalUrl = z
  .union([
    z.url("Ingresa una URL válida.").refine(
      (value) => value.startsWith("https://") || value.startsWith("http://"),
      "El sitio web debe usar http o https."
    ),
    z.literal(""),
  ])
  .transform((value) => value || null)

const optionalText = (maximum: number) => z
  .string()
  .trim()
  .max(maximum)
  .optional()
  .transform((value) => value || null)

const activeValue = z.enum(["true", "false"]).transform((value) => value === "true")
const checkboxValue = z.preprocess((value) => value === "on" || value === "true", z.boolean())

export const providerFormSchema = z.object({
  id: optionalGuid.optional(),
  name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres.").max(160),
  legalName: optionalText(200),
  taxId: optionalText(20).transform((value) => value?.toLocaleUpperCase("es-MX") ?? null),
  email: optionalEmail,
  phone: optionalText(50),
  website: optionalUrl,
  notes: optionalText(4000),
})

export const providerStatusSchema = z.object({
  id: z.guid(),
  active: activeValue,
})

export const providerContactSchema = z.object({
  id: optionalGuid.optional(),
  providerId: z.guid(),
  name: z.string().trim().min(2, "El contacto debe tener al menos 2 caracteres.").max(160),
  role: optionalText(100),
  email: optionalEmail,
  phone: optionalText(50),
  isPrimary: checkboxValue,
  active: activeValue,
})

export const providerOfferingSchema = z.object({
  id: optionalGuid.optional(),
  providerId: z.guid(),
  name: z.string().trim().min(2, "La oferta debe tener al menos 2 caracteres.").max(180),
  offeringType: z.enum(["product", "license_subscription", "service"]),
  brandPlatform: optionalText(160),
  category: z.enum([
    "computer_equipment",
    "accessories",
    "consumables",
    "software",
    "cybersecurity",
    "cloud",
    "support",
    "other",
  ]),
  description: optionalText(2000),
  active: activeValue,
})

export type ProviderFormInput = z.infer<typeof providerFormSchema>
export type ProviderStatusInput = z.infer<typeof providerStatusSchema>
export type ProviderContactInput = z.infer<typeof providerContactSchema>
export type ProviderOfferingInput = z.infer<typeof providerOfferingSchema>
