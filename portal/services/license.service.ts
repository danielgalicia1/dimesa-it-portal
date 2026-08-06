import "server-only"

import { createClient } from "@/lib/supabase/server"
import type { LicenseInput, RenewalInput } from "@/schemas/license"
import type { Tables } from "@/types/database"
import type { BillingCycle, License, LicenseExpedient, LicenseKind, LicenseRenewal } from "@/types/license"

type LicenseRow = Tables<"licenses">
type RenewalRow = Tables<"license_renewals">

function assertResult(error: { message: string } | null) { if (error) throw new Error(error.message) }

function mapLicense(row: LicenseRow, provider?: string): License {
  return { id: row.id, product: row.product, kind: row.kind as LicenseKind, modality: row.modality,
    billingCycle: row.billing_cycle as BillingCycle, quantity: row.total_quantity, amount: row.amount,
    currency: row.currency, startsOn: row.starts_on, expiresOn: row.expires_on,
    nextPaymentOn: row.next_payment_on, providerId: row.provider_id, provider: provider ?? null,
    autoRenew: row.auto_renew, noticeDays: row.notice_days, accountReference: row.account_reference,
    notes: row.notes, active: row.active }
}

export async function getLicenses(): Promise<readonly License[]> {
  const supabase = await createClient()
  const [licenses, providers] = await Promise.all([
    supabase.from("licenses").select("*").order("product"),
    supabase.from("providers").select("id,name"),
  ])
  assertResult(licenses.error); assertResult(providers.error)
  const names = new Map((providers.data ?? []).map((p) => [p.id, p.name]))
  return ((licenses.data ?? []) as LicenseRow[]).map((row) => mapLicense(row, row.provider_id ? names.get(row.provider_id) : undefined))
}

export async function getLicense(id: string): Promise<LicenseExpedient | null> {
  const supabase = await createClient()
  const [licenseResult, renewalsResult, providersResult] = await Promise.all([
    supabase.from("licenses").select("*").eq("id", id).maybeSingle(),
    supabase.from("license_renewals").select("*").eq("license_id", id).order("paid_on", { ascending: false }),
    supabase.from("providers").select("id,name"),
  ])
  assertResult(licenseResult.error); assertResult(renewalsResult.error); assertResult(providersResult.error)
  if (!licenseResult.data) return null
  const row = licenseResult.data as LicenseRow
  const provider = (providersResult.data ?? []).find((p) => p.id === row.provider_id)?.name
  return { license: mapLicense(row, provider), renewals: ((renewalsResult.data ?? []) as RenewalRow[]).map((r): LicenseRenewal => ({
    id: r.id, paidOn: r.paid_on, periodStartsOn: r.period_starts_on, periodEndsOn: r.period_ends_on,
    amount: r.amount, currency: r.currency, paymentReference: r.payment_reference, notes: r.notes,
  })) }
}

export async function getLicenseProviders() {
  const supabase = await createClient()
  const { data, error } = await supabase.from("providers").select("id,name").eq("active", true).order("name")
  assertResult(error); return data ?? []
}

export async function saveLicense(input: LicenseInput) {
  const supabase = await createClient()
  const values = { product: input.product, kind: input.kind, modality: input.modality,
    billing_cycle: input.billingCycle, total_quantity: input.quantity, amount: input.amount,
    currency: input.currency, starts_on: input.startsOn, expires_on: input.expiresOn,
    next_payment_on: input.nextPaymentOn, provider_id: input.providerId, auto_renew: input.autoRenew,
    notice_days: input.noticeDays, account_reference: input.accountReference, notes: input.notes, active: input.active }
  const result = input.id
    ? await supabase.from("licenses").update(values).eq("id", input.id).select("id").single()
    : await supabase.from("licenses").insert(values).select("id").single()
  assertResult(result.error); if (!result.data) throw new Error("No se obtuvo el registro guardado.")
  return result.data.id
}

export async function addRenewal(input: RenewalInput) {
  const supabase = await createClient()
  const { error } = await supabase.rpc("record_license_renewal", {
    p_license_id: input.licenseId, p_paid_on: input.paidOn,
    p_period_starts_on: input.periodStartsOn, p_period_ends_on: input.periodEndsOn,
    p_amount: input.amount, p_currency: input.currency,
    p_payment_reference: input.paymentReference, p_notes: input.notes,
  })
  assertResult(error)
}
