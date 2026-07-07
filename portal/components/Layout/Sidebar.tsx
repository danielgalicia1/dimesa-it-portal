"use client"

import { LayoutDashboard, Laptop } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const navigationItems = [
  { label: "Panel de control", href: "/", icon: LayoutDashboard },
  { label: "Activos TI", href: "/assets", icon: Laptop },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 w-64 border-r border-white/10 bg-[#0d1117] px-4 py-6">
      <h1 className="px-3 text-lg font-semibold text-foreground">
        DIMESA IT Portal
      </h1>

      <nav className="mt-8" aria-label="Navegación principal">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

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
    </aside>
  )
}
