"use client"

import { Pencil, Plus, Search, Upload } from "lucide-react"
import Link from "next/link"
import { useMemo, useState } from "react"

import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import { useUsers } from "@/hooks/useUsers"

import { UserStatusForm } from "./UserStatusForm"

export function Users() {
  const { users, source } = useUsers()
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("active")

  const filteredUsers = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase("es-MX")
    return users.filter((user) => {
      const matchesSearch = !normalized || [
        user.fullName,
        user.employeeNumber ?? "",
        user.email ?? "",
        user.area ?? "",
      ].some((value) => value.toLocaleLowerCase("es-MX").includes(normalized))
      const matchesStatus = status === "all" || (status === "active" ? user.active : !user.active)
      return matchesSearch && matchesStatus
    })
  }, [search, status, users])

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">Usuarios</span>
        </nav>

        <PageHeader
          className="mt-6"
          title="Usuarios"
          description="Administra las personas a quienes se pueden asignar Activos TI."
          actions={
            <div className="flex flex-wrap gap-2">
              <Button asChild size="lg" variant="outline">
                <Link href="/users/import"><Upload aria-hidden="true" />Carga masiva</Link>
              </Button>
              <Button asChild size="lg">
                <Link href="/users/new"><Plus aria-hidden="true" />Nuevo usuario</Link>
              </Button>
            </div>
          }
        />

        <Card className="mt-8" title="Estado del catálogo">
          <InfoGrid>
            <InfoItem label="Fuente" value={source} indicator="●" />
            <InfoItem label="Usuarios activos" value={users.filter((user) => user.active).length} />
            <InfoItem label="Usuarios inactivos" value={users.filter((user) => !user.active).length} />
          </InfoGrid>
        </Card>

        <section className="mt-6" aria-label="Catálogo de usuarios">
          <div className="mb-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por nombre, número, correo o área..."
                aria-label="Buscar usuarios"
                className="h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
              />
            </div>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              aria-label="Filtrar por estado"
              className="h-10 rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
            >
              <option value="active">Activos</option>
              <option value="inactive">Inactivos</option>
              <option value="all">Todos</option>
            </select>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-3 pb-3 font-medium">Usuario</th>
                    <th className="px-3 pb-3 font-medium">Número</th>
                    <th className="px-3 pb-3 font-medium">Correo</th>
                    <th className="px-3 pb-3 font-medium">Área</th>
                    <th className="px-3 pb-3 font-medium">Estado</th>
                    <th className="px-3 pb-3 text-right font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-white/10 last:border-0">
                      <td className="px-3 py-4 font-medium text-foreground">{user.fullName}</td>
                      <td className="px-3 py-4 text-muted-foreground">{user.employeeNumber ?? "Sin número"}</td>
                      <td className="px-3 py-4 text-muted-foreground">{user.email ?? "Sin correo"}</td>
                      <td className="px-3 py-4 text-muted-foreground">{user.area ?? "Sin área"}</td>
                      <td className="px-3 py-4"><StatusBadge tone={user.active ? "success" : "neutral"}>{user.active ? "Activo" : "Inactivo"}</StatusBadge></td>
                      <td className="px-3 py-4">
                        <div className="flex justify-end gap-2">
                          <Button asChild size="sm" variant="outline">
                            <Link href={`/users/${user.id}/edit`}><Pencil aria-hidden="true" />Editar</Link>
                          </Button>
                          <UserStatusForm id={user.id} active={user.active} />
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 ? (
                    <tr><td colSpan={6} className="px-3 py-10 text-center text-muted-foreground">No se encontraron usuarios con los filtros seleccionados.</td></tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      </div>
    </AppLayout>
  )
}
