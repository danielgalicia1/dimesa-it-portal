import {
  Activity,
  ArrowRight,
  CalendarClock,
  CircleDot,
  ClipboardList,
  Laptop,
  MapPin,
  Plus,
  UserPlus,
  UsersRound,
  Wrench,
} from "lucide-react"
import Link from "next/link"

import { AppLayout } from "@/components/layout/AppLayout"
import { ActionBar } from "@/components/ui/ActionBar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { EmptyState } from "@/components/ui/EmptyState"
import { ErrorState } from "@/components/ui/ErrorState"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import { cn } from "@/lib/utils"
import type {
  DashboardAlertTone,
  DashboardData,
} from "@/types/dashboard"

const toneStyles: Record<DashboardAlertTone | "healthy", string> = {
  critical: "border-red-500/30 bg-red-500/5 text-red-300",
  warning: "border-amber-400/30 bg-amber-400/5 text-amber-200",
  healthy: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  info: "border-blue-400/30 bg-blue-400/5 text-blue-200",
}

const alertDotStyles: Record<DashboardAlertTone, string> = {
  critical: "bg-red-400 shadow-red-400/40",
  warning: "bg-amber-300 shadow-amber-300/40",
  info: "bg-blue-400 shadow-blue-400/40",
}

const quickActions = [
  { label: "Registrar activo", icon: Laptop, href: "/assets/new" },
  { label: "Consultar activos", icon: ClipboardList, href: "/assets" },
  { label: "Registrar usuario", icon: UserPlus, href: "/users/new" },
  { label: "Consultar usuarios", icon: UsersRound, href: "/users" },
]

interface DashboardProps {
  data?: DashboardData
  errorMessage?: string
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

export function Dashboard({ data, errorMessage }: DashboardProps) {
  if (!data) {
    return (
      <AppLayout>
        <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <PageHeader
            className="mb-9"
            title="Panel de control"
            description="Resumen operativo del Departamento de TI."
          />
          <ErrorState
            description={
              errorMessage ??
              "No fue posible consultar la información del Dashboard."
            }
            action={
              <Button asChild variant="outline">
                <Link href="/">Reintentar</Link>
              </Button>
            }
          />
        </div>
      </AppLayout>
    )
  }

  const { metrics, alerts, recentActivity } = data
  const operationalAssets = metrics.assignedAssets + metrics.inOperationAssets
  const pendingTasks = metrics.registeredAssets + metrics.maintenanceAssets
  const criticalActions = alerts.filter(
    (alert) => alert.tone === "critical"
  ).length

  const summaryItems = [
    {
      label: "Activos vigentes",
      value: metrics.totalAssets,
      detail: "Inventario operativo sin bajas archivadas",
      tone: "info" as const,
    },
    {
      label: "Pendientes operativos",
      value: pendingTasks,
      detail: "Registrados o actualmente en mantenimiento",
      tone: pendingTasks > 0 ? ("warning" as const) : ("healthy" as const),
    },
    {
      label: "En uso operativo",
      value: operationalAssets,
      detail: "Asignados a personas o colocados en operación",
      tone: "healthy" as const,
    },
  ]

  const statistics = [
    {
      label: "Disponibles",
      value: metrics.availableAssets,
      detail: "Listos para asignación",
      icon: CircleDot,
    },
    {
      label: "Asignados",
      value: metrics.assignedAssets,
      detail: "Con responsable individual",
      icon: UsersRound,
    },
    {
      label: "En operación",
      value: metrics.inOperationAssets,
      detail: "Compartidos o de infraestructura",
      icon: MapPin,
    },
    {
      label: "En mantenimiento",
      value: metrics.maintenanceAssets,
      detail: "Con trabajo activo",
      icon: Wrench,
    },
    {
      label: "Usuarios activos",
      value: metrics.activeUsers,
      detail: "Disponibles para asignación",
      icon: UsersRound,
    },
  ]

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <PageHeader
          className="mb-9"
          eyebrow={
            <>
              <Activity className="size-4" aria-hidden="true" />
              Centro de Operaciones de TI
            </>
          }
          title="Panel de control"
          description={`Resumen operativo actualizado el ${formatDateTime(
            data.generatedAt
          )}.`}
          descriptionClassName="max-w-2xl"
        />

        <section aria-labelledby="executive-summary">
          <SectionHeader
            headingId="executive-summary"
            title="Resumen ejecutivo"
          />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {summaryItems.map((item) => (
              <Card
                key={item.label}
                className={cn("border", toneStyles[item.tone])}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-3 text-4xl font-semibold tracking-tight text-foreground">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 size-5 opacity-70"
                    aria-hidden="true"
                  />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <Card className="mt-10" title="Estado del Proyecto">
          <InfoGrid className="sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem label="Versión" value="0.1 Alpha" />
            <InfoItem label="Sprint" value="8.1" />
            <InfoItem
              label="Estado"
              value={<StatusBadge tone="success">Completado</StatusBadge>}
            />
            <InfoItem label="Arquitectura" value="Features + Supabase" />
          </InfoGrid>
        </Card>

        <section className="mt-10" aria-labelledby="priority-alerts">
          <SectionHeader
            headingId="priority-alerts"
            title="Alertas prioritarias"
            badge={
              <StatusBadge
                tone={criticalActions > 0 ? "critical" : "success"}
                appearance="counter"
              >
                {alerts.length} {alerts.length === 1 ? "alerta" : "alertas"}
              </StatusBadge>
            }
          />
          {alerts.length > 0 ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {alerts.map((alert) => (
                <Card key={alert.id} className="h-full">
                  <div className="flex h-full flex-col">
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-1.5 size-2.5 shrink-0 rounded-full shadow-[0_0_12px]",
                          alertDotStyles[alert.tone]
                        )}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold leading-6 text-foreground">
                          {alert.title}
                        </p>
                        <p className="mt-2 text-sm leading-5 text-muted-foreground">
                          {alert.detail}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 border-t border-white/10 pt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {alert.meta}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-4">
              <EmptyState
                title="Sin alertas prioritarias"
                description="No hay vencimientos, mantenimientos activos ni activos pendientes de colocación."
              />
            </Card>
          )}
        </section>

        <section className="mt-10" aria-labelledby="quick-statistics">
          <SectionHeader
            headingId="quick-statistics"
            title="Estadísticas rápidas"
          />
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {statistics.map((statistic) => {
              const Icon = statistic.icon
              return (
                <Card key={statistic.label}>
                  <Icon className="size-5 text-blue-400" aria-hidden="true" />
                  <p className="mt-5 text-3xl font-semibold tracking-tight text-foreground">
                    {statistic.value}
                  </p>
                  <p className="mt-1 font-medium text-foreground">
                    {statistic.label}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {statistic.detail}
                  </p>
                </Card>
              )
            })}
          </div>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.8fr)]">
          <section aria-labelledby="recent-activity">
            <SectionHeader
              headingId="recent-activity"
              title="Actividad reciente"
            />
            <Card className="mt-4">
              {recentActivity.length > 0 ? (
                <ol className="space-y-0">
                  {recentActivity.map((event, index) => (
                    <li
                      key={event.id}
                      className="relative flex gap-4 pb-6 last:pb-0"
                    >
                      {index < recentActivity.length - 1 ? (
                        <span
                          className="absolute left-[5px] top-4 h-full w-px bg-white/10"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span
                        className="relative mt-1.5 size-3 shrink-0 rounded-full border-2 border-blue-400 bg-[#0d1117]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1 sm:flex sm:items-start sm:justify-between sm:gap-4">
                        <div>
                          <p className="font-medium text-foreground">
                            {event.title}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {event.detail}
                          </p>
                        </div>
                        <time
                          className="mt-2 block shrink-0 text-xs text-muted-foreground sm:mt-0"
                          dateTime={event.createdAt}
                        >
                          {formatDateTime(event.createdAt)}
                        </time>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <EmptyState
                  title="Sin actividad reciente"
                  description="Los movimientos de Activos TI aparecerán aquí conforme se registren."
                />
              )}
            </Card>
          </section>

          <section aria-labelledby="quick-actions">
            <SectionHeader
              headingId="quick-actions"
              title="Acciones rápidas"
            />
            <Card
              className="mt-4"
              title="Procesos disponibles"
              description="Accede directamente a los flujos operativos existentes."
            >
              <ActionBar className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Button
                      key={action.label}
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-11 w-full justify-start border-white/10 bg-white/[0.03] px-3 hover:border-blue-400/40 hover:bg-blue-400/10"
                    >
                      <Link href={action.href}>
                        <span className="mr-1 flex size-7 items-center justify-center rounded-md bg-blue-400/10 text-blue-300">
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        {action.label}
                        <Plus className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
                      </Link>
                    </Button>
                  )
                })}
              </ActionBar>
              <div className="mt-5 flex items-start gap-2 rounded-lg border border-blue-400/20 bg-blue-400/5 p-3 text-xs leading-5 text-blue-100/80">
                <CalendarClock
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                El mantenimiento se registra desde el Expediente del Activo para
                conservar su contexto e Historial.
              </div>
            </Card>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}
