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

export interface ProjectStatus {
  version: string
  sprint: string
  status: string
  architecture: string
}

export const projectStatus: ProjectStatus = {
  version: "0.1 Alpha",
  sprint: "7.7",
  status: "En progreso",
  architecture: "Features + Entidades",
}

export const summaryItems: SummaryItem[] = [
  {
    label: "Acciones críticas",
    value: 3,
    icon: "🔴",
    tone: "critical",
    detail: "Requieren atención hoy",
  },
  {
    label: "Tareas pendientes",
    value: 12,
    icon: "🟡",
    tone: "warning",
    detail: "En toda la operación de TI",
  },
  {
    label: "Procesos saludables",
    value: 24,
    icon: "🟢",
    tone: "healthy",
    detail: "Funcionan según lo esperado",
  },
]

export const priorityAlerts: AlertItem[] = [
  {
    title: "La licencia de Bitdefender vence en 8 días",
    detail: "Renovar 150 licencias de endpoints antes del 14 de julio.",
    meta: "Gestión de licencias",
    tone: "critical",
  },
  {
    title: "Existencias bajas de tóner",
    detail: "El inventario de tóner negro está por debajo del nivel mínimo.",
    meta: "Consumibles",
    tone: "warning",
  },
  {
    title: "Mantenimiento de UPS pendiente",
    detail: "La revisión del UPS del cuarto de servidores está programada para esta semana.",
    meta: "Mantenimiento preventivo",
    tone: "warning",
  },
  {
    title: "Tres impresoras con el proveedor de servicio",
    detail: "Dos reparaciones esperan diagnóstico y una está en espera de refacciones.",
    meta: "Reparación de equipos",
    tone: "info",
  },
]

export const statistics: StatisticItem[] = [
  { label: "Equipos", value: 186, detail: "172 activos", icon: Laptop },
  { label: "Impresoras", value: 28, detail: "25 disponibles", icon: Printer },
  { label: "Licencias", value: 42, detail: "4 vencen pronto", icon: ShieldCheck },
  { label: "Proveedores", value: 16, detail: "13 activos", icon: Building2 },
  { label: "Credenciales", value: 94, detail: "Todas protegidas", icon: KeyRound },
]

export const recentActivity = [
  {
    title: "Equipo DIM-LAP-084 registrado",
    detail: "Dell Latitude 5450 asignada a Finanzas.",
    time: "Hoy, 09:42",
  },
  {
    title: "Licencia de Microsoft 365 actualizada",
    detail: "Se actualizaron la fecha de renovación y los puestos asignados.",
    time: "Hoy, 08:15",
  },
  {
    title: "Mantenimiento de impresora completado",
    detail: "Se cerró el servicio preventivo de DIM-PRN-012.",
    time: "Ayer, 16:30",
  },
  {
    title: "Contacto de proveedor agregado",
    detail: "Se guardó un nuevo contacto técnico para DataSafe Solutions.",
    time: "Ayer, 11:05",
  },
]
