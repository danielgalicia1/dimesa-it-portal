export type LicenseKind = "license" | "subscription" | "service"
export type BillingCycle = "monthly" | "quarterly" | "semiannual" | "annual" | "one_time"

export interface License {
  readonly id: string
  readonly product: string
  readonly kind: LicenseKind
  readonly modality: string
  readonly billingCycle: BillingCycle
  readonly quantity: number
  readonly amount: number | null
  readonly currency: string
  readonly startsOn: string | null
  readonly expiresOn: string | null
  readonly nextPaymentOn: string | null
  readonly providerId: string | null
  readonly provider: string | null
  readonly autoRenew: boolean
  readonly noticeDays: number
  readonly accountReference: string | null
  readonly notes: string | null
  readonly active: boolean
}

export interface LicenseRenewal {
  readonly id: string
  readonly paidOn: string
  readonly periodStartsOn: string | null
  readonly periodEndsOn: string | null
  readonly amount: number | null
  readonly currency: string
  readonly paymentReference: string | null
  readonly notes: string | null
}

export interface LicenseCatalogItem { readonly id: string; readonly name: string }
export interface LicenseExpedient { readonly license: License; readonly renewals: readonly LicenseRenewal[] }

export const kindLabels: Record<LicenseKind, string> = { license: "Licencia", subscription: "Suscripción", service: "Servicio" }
export const cycleLabels: Record<BillingCycle, string> = { monthly: "Mensual", quarterly: "Trimestral", semiannual: "Semestral", annual: "Anual", one_time: "Pago único" }
