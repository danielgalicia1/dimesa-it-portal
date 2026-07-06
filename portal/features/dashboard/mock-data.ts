import {
  Building2,
  KeyRound,
  Laptop,
  Printer,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export type DashboardTone = "critical" | "warning" | "healthy" | "info"

export interface SummaryItem {
  label: string
  value: number
  icon: string
  tone: DashboardTone
  detail: string
}

export interface AlertItem {
  title: string
  detail: string
  meta: string
  tone: DashboardTone
}

export interface StatisticItem {
  label: string
  value: number
  detail: string
  icon: LucideIcon
}

export const summaryItems: SummaryItem[] = [
  {
    label: "Critical actions",
    value: 3,
    icon: "🔴",
    tone: "critical",
    detail: "Require attention today",
  },
  {
    label: "Pending tasks",
    value: 12,
    icon: "🟡",
    tone: "warning",
    detail: "Across the IT operation",
  },
  {
    label: "Healthy processes",
    value: 24,
    icon: "🟢",
    tone: "healthy",
    detail: "Running as expected",
  },
]

export const priorityAlerts: AlertItem[] = [
  {
    title: "Bitdefender license expires in 8 days",
    detail: "Renew 150 endpoint licenses before July 14.",
    meta: "License management",
    tone: "critical",
  },
  {
    title: "Low toner stock",
    detail: "Black toner inventory is below the minimum level.",
    meta: "Consumables",
    tone: "warning",
  },
  {
    title: "UPS maintenance due",
    detail: "Server room UPS inspection is scheduled this week.",
    meta: "Preventive maintenance",
    tone: "warning",
  },
  {
    title: "Three printers at service provider",
    detail: "Two repairs are awaiting diagnosis and one awaits parts.",
    meta: "Equipment repair",
    tone: "info",
  },
]

export const statistics: StatisticItem[] = [
  { label: "Equipment", value: 186, detail: "172 active", icon: Laptop },
  { label: "Printers", value: 28, detail: "25 available", icon: Printer },
  { label: "Licenses", value: 42, detail: "4 expire soon", icon: ShieldCheck },
  { label: "Providers", value: 16, detail: "13 active", icon: Building2 },
  { label: "Credentials", value: 94, detail: "All protected", icon: KeyRound },
]

export const recentActivity = [
  {
    title: "Equipment DIM-LAP-084 registered",
    detail: "Dell Latitude 5450 assigned to Finance.",
    time: "Today, 09:42",
  },
  {
    title: "Microsoft 365 license updated",
    detail: "Renewal date and assigned seats were updated.",
    time: "Today, 08:15",
  },
  {
    title: "Printer maintenance completed",
    detail: "Preventive service closed for DIM-PRN-012.",
    time: "Yesterday, 16:30",
  },
  {
    title: "Provider contact added",
    detail: "New technical contact saved for DataSafe Solutions.",
    time: "Yesterday, 11:05",
  },
]
