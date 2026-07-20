import { Suspense } from "react"

import { Dashboard } from "@/features/dashboard/Dashboard"
import { DashboardLoading } from "@/features/dashboard/DashboardLoading"
import { getDashboardData } from "@/services/dashboard.service"

async function loadDashboard() {
  try {
    const data = await getDashboardData()
    return { data, errorMessage: null }
  } catch {
    return {
      data: null,
      errorMessage:
        "No fue posible consultar la operación actual. Verifica la conexión con Supabase e inténtalo nuevamente.",
    }
  }
}

async function DashboardContent() {
  const result = await loadDashboard()
  return (
    <Dashboard
      data={result.data ?? undefined}
      errorMessage={result.errorMessage ?? undefined}
    />
  )
}

export default function Home() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent />
    </Suspense>
  )
}
