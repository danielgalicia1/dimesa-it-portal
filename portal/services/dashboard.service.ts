import "server-only"

import { createClient } from "@/lib/supabase/server"
import type { Tables } from "@/types/database"
import type {
  DashboardActivity,
  DashboardAlert,
  DashboardData,
} from "@/types/dashboard"

type AssetRow = Pick<
  Tables<"assets">,
  "id" | "inventory_number" | "name" | "status" | "archived_at"
>
type HistoryRow = Pick<
  Tables<"asset_history">,
  "id" | "asset_id" | "actor_id" | "description" | "created_at"
>
type MaintenanceRow = Pick<
  Tables<"asset_maintenances">,
  | "id"
  | "asset_id"
  | "status"
  | "reason"
  | "expected_return_on"
  | "next_maintenance_on"
>
type ProfileRow = Pick<Tables<"profiles">, "id" | "display_name">
type LicenseDueRow = Pick<Tables<"licenses">, "id" | "product" | "expires_on" | "next_payment_on" | "notice_days">

function assertResult(error: { message: string } | null) {
  if (error) {
    throw new Error(error.message)
  }
}

function formatDateValue(date: Date) {
  return date.toISOString().slice(0, 10)
}

function addDays(date: Date, days: number) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

function maintenanceLabel(count: number) {
  return count === 1 ? "mantenimiento" : "mantenimientos"
}

function assetLabel(count: number) {
  return count === 1 ? "activo" : "activos"
}

export async function getDashboardData(): Promise<DashboardData> {
  const supabase = await createClient()
  const now = new Date()
  const today = formatDateValue(now)
  const nextThirtyDays = formatDateValue(addDays(now, 30))

  const [
    assetsResult,
    activeUsersResult,
    activeMaintenancesResult,
    upcomingMaintenancesResult,
    historyResult,
    profilesResult,
    licensesResult,
  ] = await Promise.all([
    supabase
      .from("assets")
      .select("id, inventory_number, name, status, archived_at"),
    supabase
      .from("people")
      .select("id", { count: "exact", head: true })
      .eq("active", true),
    supabase
      .from("asset_maintenances")
      .select("id, asset_id, status, reason, expected_return_on, next_maintenance_on")
      .in("status", ["open", "in_progress"]),
    supabase
      .from("asset_maintenances")
      .select("id, asset_id, status, reason, expected_return_on, next_maintenance_on")
      .not("next_maintenance_on", "is", null)
      .gte("next_maintenance_on", today)
      .lte("next_maintenance_on", nextThirtyDays)
      .order("next_maintenance_on"),
    supabase
      .from("asset_history")
      .select("id, asset_id, actor_id, description, created_at")
      .order("created_at", { ascending: false })
      .limit(8),
    supabase.from("profiles").select("id, display_name"),
    supabase.from("licenses").select("id, product, expires_on, next_payment_on, notice_days").eq("active", true),
  ])

  ;[
    assetsResult,
    activeUsersResult,
    activeMaintenancesResult,
    upcomingMaintenancesResult,
    historyResult,
    profilesResult,
    licensesResult,
  ].forEach((result) => assertResult(result.error))

  const allAssets = (assetsResult.data ?? []) as AssetRow[]
  const activeAssets = allAssets.filter((asset) => asset.archived_at === null)
  const activeMaintenances =
    (activeMaintenancesResult.data ?? []) as MaintenanceRow[]
  const upcomingMaintenances =
    (upcomingMaintenancesResult.data ?? []) as MaintenanceRow[]
  const overdueMaintenances = activeMaintenances.filter(
    (maintenance) =>
      maintenance.expected_return_on !== null &&
      maintenance.expected_return_on < today
  )

  const countStatus = (status: AssetRow["status"]) =>
    activeAssets.filter((asset) => asset.status === status).length

  const registeredAssets = countStatus("registered")
  const alerts: DashboardAlert[] = []
  const dueLicenses = ((licensesResult.data ?? []) as LicenseDueRow[]).map((license) => ({
    ...license,
    dueOn: license.next_payment_on ?? license.expires_on,
  })).filter((license) => license.dueOn)
  const overdueLicenses = dueLicenses.filter((license) => license.dueOn! < today)
  const upcomingLicenses = dueLicenses.filter((license) => {
    if (license.dueOn! < today) return false
    const limit = formatDateValue(addDays(now, license.notice_days))
    return license.dueOn! <= limit
  })

  if (overdueLicenses.length > 0) alerts.push({
    id: "overdue-licenses", title: `${overdueLicenses.length} pagos o licencias vencidos`,
    detail: overdueLicenses.slice(0, 3).map((item) => item.product).join(", "),
    meta: "Licencias y Servicios", tone: "critical",
  })
  if (upcomingLicenses.length > 0) alerts.push({
    id: "upcoming-licenses", title: `${upcomingLicenses.length} pagos o renovaciones próximos`,
    detail: upcomingLicenses.slice(0, 3).map((item) => item.product).join(", "),
    meta: "Licencias y Servicios", tone: "warning",
  })

  if (overdueMaintenances.length > 0) {
    const count = overdueMaintenances.length
    alerts.push({
      id: "overdue-maintenance",
      title: `${count} ${maintenanceLabel(count)} con retorno vencido`,
      detail:
        "La fecha esperada de regreso ya pasó y el mantenimiento continúa abierto.",
      meta: "Atención inmediata",
      tone: "critical",
    })
  }

  if (activeMaintenances.length > 0) {
    const count = activeMaintenances.length
    alerts.push({
      id: "active-maintenance",
      title:
        count === 1
          ? "1 mantenimiento abierto o en proceso"
          : `${count} mantenimientos abiertos o en proceso`,
      detail:
        "Consulta los expedientes para revisar el avance y registrar el cierre.",
      meta: "Mantenimiento",
      tone: "warning",
    })
  }

  if (upcomingMaintenances.length > 0) {
    const count = upcomingMaintenances.length
    alerts.push({
      id: "upcoming-maintenance",
      title:
        count === 1
          ? "1 mantenimiento programado en los próximos 30 días"
          : `${count} mantenimientos programados en los próximos 30 días`,
      detail:
        "Existen revisiones futuras registradas en el historial de mantenimiento.",
      meta: "Programación preventiva",
      tone: "info",
    })
  }

  if (registeredAssets > 0) {
    alerts.push({
      id: "registered-assets",
      title: `${registeredAssets} ${assetLabel(registeredAssets)} ${
        registeredAssets === 1 ? "pendiente" : "pendientes"
      } de colocación`,
      detail:
        "Los activos permanecen registrados hasta su asignación o puesta en operación.",
      meta: "Inventario",
      tone: "warning",
    })
  }

  const assetById = new Map(allAssets.map((asset) => [asset.id, asset]))
  const profileById = new Map(
    ((profilesResult.data ?? []) as ProfileRow[]).map((profile) => [
      profile.id,
      profile.display_name,
    ])
  )

  const recentActivity: DashboardActivity[] = (
    (historyResult.data ?? []) as HistoryRow[]
  ).map((event) => {
    const asset = assetById.get(event.asset_id)
    const actor = event.actor_id
      ? profileById.get(event.actor_id) ?? "Usuario del portal"
      : "Sistema"

    return {
      id: event.id,
      title: event.description,
      detail: `${asset?.inventory_number ?? "Activo"} · ${actor}`,
      createdAt: event.created_at,
    }
  })

  return {
    generatedAt: now.toISOString(),
    metrics: {
      totalAssets: activeAssets.length,
      registeredAssets,
      availableAssets: countStatus("available"),
      assignedAssets: countStatus("assigned"),
      inOperationAssets: countStatus("in_operation"),
      maintenanceAssets: countStatus("maintenance"),
      activeUsers: activeUsersResult.count ?? 0,
    },
    alerts,
    recentActivity,
  }
}
