import { z } from "zod"

const optionalText = (max: number) => z.string().trim().max(max).transform((v) => v || null)
const optionalDate = z.string().transform((v) => v || null)
const optionalGuid = z.union([z.guid(), z.literal("")]).transform((v) => v || null)
const optionalMoney = z.union([z.coerce.number().min(0), z.literal("")]).transform((v) => v === "" ? null : v)

export const licenseSchema = z.object({
  id: optionalGuid.optional(),
  product: z.string().trim().min(2).max(180),
  kind: z.enum(["license", "subscription", "service"]),
  modality: z.string().trim().min(2).max(100),
  billingCycle: z.enum(["monthly", "quarterly", "semiannual", "annual", "one_time"]),
  quantity: z.coerce.number().int().min(1).max(100000),
  amount: optionalMoney,
  currency: z.string().trim().length(3).transform((v) => v.toUpperCase()),
  startsOn: optionalDate,
  expiresOn: optionalDate,
  nextPaymentOn: optionalDate,
  providerId: optionalGuid,
  autoRenew: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
  noticeDays: z.coerce.number().int().min(0).max(365),
  accountReference: optionalText(200),
  notes: optionalText(4000),
  active: z.enum(["true", "false"]).transform((v) => v === "true"),
}).refine((v) => !v.startsOn || !v.expiresOn || v.expiresOn >= v.startsOn, { message: "El vencimiento no puede ser anterior al inicio." })

export const renewalSchema = z.object({
  licenseId: z.guid(),
  paidOn: z.string().min(1),
  periodStartsOn: optionalDate,
  periodEndsOn: optionalDate,
  amount: optionalMoney,
  currency: z.string().trim().length(3).transform((v) => v.toUpperCase()),
  paymentReference: optionalText(200),
  notes: optionalText(2000),
}).refine((v) => !v.periodStartsOn || !v.periodEndsOn || v.periodEndsOn >= v.periodStartsOn, { message: "El fin del periodo no puede ser anterior al inicio." })

export type LicenseInput = z.infer<typeof licenseSchema>
export type RenewalInput = z.infer<typeof renewalSchema>
