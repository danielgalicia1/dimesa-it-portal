export type DashboardAlertTone = "critical" | "warning" | "info"

export interface DashboardMetrics {
  readonly totalAssets: number
  readonly registeredAssets: number
  readonly availableAssets: number
  readonly assignedAssets: number
  readonly inOperationAssets: number
  readonly maintenanceAssets: number
  readonly activeUsers: number
}

export interface DashboardAlert {
  readonly id: string
  readonly title: string
  readonly detail: string
  readonly meta: string
  readonly tone: DashboardAlertTone
}

export interface DashboardActivity {
  readonly id: string
  readonly title: string
  readonly detail: string
  readonly createdAt: string
}

export interface DashboardData {
  readonly generatedAt: string
  readonly metrics: DashboardMetrics
  readonly alerts: readonly DashboardAlert[]
  readonly recentActivity: readonly DashboardActivity[]
}
