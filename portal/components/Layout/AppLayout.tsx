import type { ReactNode } from "react"

import { Sidebar } from "./Sidebar"

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="dark min-h-screen bg-[#010409] text-foreground">
      <Sidebar />
      <main className="min-h-screen pl-64">{children}</main>
    </div>
  )
}
