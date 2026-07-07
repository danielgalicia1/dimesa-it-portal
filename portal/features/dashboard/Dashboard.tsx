import {
  Activity,
  ArrowRight,
  Building2,
  CalendarClock,
  Laptop,
  Plus,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react"

import { AppCard } from "@/components/ui/AppCard"
import { Button } from "@/components/ui/button"
import { PageTitle } from "@/components/ui/PageTitle"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { AppLayout } from "@/components/Layout/AppLayout"
import { cn } from "@/lib/utils"

import {
  priorityAlerts,
  recentActivity,
  statistics,
  summaryItems,
  type DashboardTone,
} from "./mock-data"

const toneStyles: Record<DashboardTone, string> = {
  critical: "border-red-500/30 bg-red-500/5 text-red-300",
  warning: "border-amber-400/30 bg-amber-400/5 text-amber-200",
  healthy: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  info: "border-blue-400/30 bg-blue-400/5 text-blue-200",
}

const alertDotStyles: Record<DashboardTone, string> = {
  critical: "bg-red-400 shadow-red-400/40",
  warning: "bg-amber-300 shadow-amber-300/40",
  healthy: "bg-emerald-400 shadow-emerald-400/40",
  info: "bg-blue-400 shadow-blue-400/40",
}

const quickActions = [
  { label: "Register Equipment", icon: Laptop },
  { label: "Register License", icon: ShieldCheck },
  { label: "Register Provider", icon: Building2 },
  { label: "Register Maintenance", icon: CalendarClock },
]

export function Dashboard() {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-400">
            <Activity className="size-4" aria-hidden="true" />
            IT Operations Center
          </div>
          <PageTitle>Dashboard</PageTitle>
          <p className="mt-2 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Operational overview of the IT department.
          </p>
        </header>

        <section aria-labelledby="executive-summary">
          <SectionTitle id="executive-summary">Executive summary</SectionTitle>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {summaryItems.map((item) => (
              <AppCard
                key={item.label}
                className={cn("border", toneStyles[item.tone])}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      <span className="mr-2" aria-hidden="true">{item.icon}</span>
                      {item.label}
                    </p>
                    <p className="mt-3 text-4xl font-semibold tracking-tight text-foreground">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                  <ArrowRight className="mt-1 size-5 opacity-70" aria-hidden="true" />
                </div>
              </AppCard>
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="priority-alerts">
          <div className="flex items-center gap-2">
            <SectionTitle id="priority-alerts">Priority alerts</SectionTitle>
            <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-xs font-semibold text-red-300">
              4 open
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {priorityAlerts.map((alert) => (
              <AppCard key={alert.title} className="h-full">
                <div className="flex h-full flex-col">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn("mt-1.5 size-2.5 shrink-0 rounded-full shadow-[0_0_12px]", alertDotStyles[alert.tone])}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold leading-6 text-foreground">{alert.title}</p>
                      <p className="mt-2 text-sm leading-5 text-muted-foreground">{alert.detail}</p>
                    </div>
                  </div>
                  <p className="mt-5 border-t border-white/10 pt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {alert.meta}
                  </p>
                </div>
              </AppCard>
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="quick-statistics">
          <SectionTitle id="quick-statistics">Quick statistics</SectionTitle>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {statistics.map((statistic) => {
              const Icon = statistic.icon
              return (
                <AppCard key={statistic.label}>
                  <Icon className="size-5 text-blue-400" aria-hidden="true" />
                  <p className="mt-5 text-3xl font-semibold tracking-tight text-foreground">
                    {statistic.value}
                  </p>
                  <p className="mt-1 font-medium text-foreground">{statistic.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{statistic.detail}</p>
                </AppCard>
              )
            })}
          </div>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.8fr)]">
          <section aria-labelledby="recent-activity">
            <SectionTitle id="recent-activity">Recent activity</SectionTitle>
            <AppCard className="mt-4">
              <ol className="space-y-0">
                {recentActivity.map((event, index) => (
                  <li key={`${event.title}-${event.time}`} className="relative flex gap-4 pb-6 last:pb-0">
                    {index < recentActivity.length - 1 ? (
                      <span className="absolute left-[5px] top-4 h-full w-px bg-white/10" aria-hidden="true" />
                    ) : null}
                    <span className="relative mt-1.5 size-3 shrink-0 rounded-full border-2 border-blue-400 bg-[#0d1117]" aria-hidden="true" />
                    <div className="min-w-0 flex-1 sm:flex sm:items-start sm:justify-between sm:gap-4">
                      <div>
                        <p className="font-medium text-foreground">{event.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{event.detail}</p>
                      </div>
                      <time className="mt-2 block shrink-0 text-xs text-muted-foreground sm:mt-0">
                        {event.time}
                      </time>
                    </div>
                  </li>
                ))}
              </ol>
            </AppCard>
          </section>

          <section aria-labelledby="quick-actions">
            <SectionTitle id="quick-actions">Quick actions</SectionTitle>
            <AppCard
              className="mt-4"
              title="Create a new record"
              description="Jump directly into a frequent IT workflow."
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Button
                      key={action.label}
                      type="button"
                      variant="outline"
                      size="lg"
                      className="h-11 w-full justify-start border-white/10 bg-white/[0.03] px-3 hover:border-blue-400/40 hover:bg-blue-400/10"
                    >
                      <span className="mr-1 flex size-7 items-center justify-center rounded-md bg-blue-400/10 text-blue-300">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      {action.label}
                      <Plus className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
                    </Button>
                  )
                })}
              </div>
              <div className="mt-5 flex items-start gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-100/80">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Demo actions are visual only and do not write to a database.
              </div>
            </AppCard>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}
