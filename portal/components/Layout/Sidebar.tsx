"use client"

import { Building2, KeyRound, LayoutDashboard, Laptop, LogOut, UsersRound } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { signOut } from "@/features/auth/actions"

const navigationItems = [
  { label: "Panel de control", href: "/", icon: LayoutDashboard },
  { label: "Activos TI", href: "/assets", icon: Laptop },
  { label: "Usuarios", href: "/users", icon: UsersRound },
  { label: "Proveedores", href: "/providers", icon: Building2 },
  { label: "Licencias y Servicios", href: "/licenses", icon: KeyRound },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 flex w-64 flex-col border-r border-white/10 bg-[#0d1117] px-4 py-6">
      <h1 className="px-3 text-lg font-semibold text-foreground">
        DIMESA IT Portal
      </h1>

      <nav className="mt-8" aria-label="Navegación principal">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`))

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground",
                    isActive && "bg-white/[0.06] text-foreground"
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <form action={signOut} className="mt-auto">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Cerrar sesión
        </button>
      </form>
    </aside>
  )
}
