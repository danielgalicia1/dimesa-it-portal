"use client"

import { Building2, Eye, Pencil, Plus, Search } from "lucide-react"
import Link from "next/link"
import { useMemo, useState } from "react"

import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { EmptyState } from "@/components/ui/EmptyState"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import { useProviders } from "@/hooks/useProviders"
import {
  providerOfferingTypeLabels,
  type ProviderOfferingType,
} from "@/types/provider"

import { ProviderStatusForm } from "./ProviderStatusForm"

export function Providers() {
  const { providers, source } = useProviders()
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("active")
  const [offeringType, setOfferingType] = useState("all")

  const filteredProviders = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase("es-MX")
    return providers.filter((provider) => {
      const searchable = [
        provider.name,
        provider.legalName ?? "",
        provider.taxId ?? "",
        provider.email ?? "",
        ...provider.contacts.flatMap((contact) => [contact.name, contact.role ?? "", contact.email ?? ""]),
        ...provider.offerings.flatMap((offering) => [offering.name, offering.brandPlatform ?? ""]),
      ]
      const matchesSearch = !normalized || searchable.some((value) =>
        value.toLocaleLowerCase("es-MX").includes(normalized)
      )
      const matchesStatus = status === "all" || (status === "active" ? provider.active : !provider.active)
      const matchesType = offeringType === "all" || provider.offerings.some(
        (offering) => offering.offeringType === offeringType && offering.active
      )
      return matchesSearch && matchesStatus && matchesType
    })
  }, [offeringType, providers, search, status])

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">Proveedores</span>
        </nav>

        <PageHeader
          className="mt-6"
          title="Proveedores"
          description="Administra las empresas que suministran productos, licencias y servicios al Departamento de TI."
          actions={
            <Button asChild size="lg"><Link href="/providers/new"><Plus aria-hidden="true" />Nuevo proveedor</Link></Button>
          }
        />

        <Card className="mt-8" title="Estado del catálogo">
          <InfoGrid>
            <InfoItem label="Fuente" value={source} indicator="●" />
            <InfoItem label="Proveedores activos" value={providers.filter((provider) => provider.active).length} />
            <InfoItem label="Ofertas activas" value={providers.flatMap((provider) => provider.offerings).filter((offering) => offering.active).length} />
          </InfoGrid>
        </Card>

        <section className="mt-6" aria-label="Catálogo de proveedores">
          <div className="mb-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px_240px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por proveedor, contacto, producto o servicio..."
                aria-label="Buscar proveedores"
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
            <select
              value={offeringType}
              onChange={(event) => setOfferingType(event.target.value)}
              aria-label="Filtrar por tipo de oferta"
              className="h-10 rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
            >
              <option value="all">Todos los tipos</option>
              {(Object.entries(providerOfferingTypeLabels) as [ProviderOfferingType, string][]).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <Card>
            {filteredProviders.length === 0 ? (
              <EmptyState
                title="No se encontraron Proveedores"
                description="Ajusta los filtros o registra el primer Proveedor real."
                icon={<Building2 className="size-5" aria-hidden="true" />}
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="px-3 pb-3 font-medium">Proveedor</th>
                      <th className="px-3 pb-3 font-medium">Productos y servicios</th>
                      <th className="px-3 pb-3 font-medium">Contacto principal</th>
                      <th className="px-3 pb-3 font-medium">Relaciones</th>
                      <th className="px-3 pb-3 font-medium">Estado</th>
                      <th className="px-3 pb-3 text-right font-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProviders.map((provider) => {
                      const primaryContact = provider.contacts.find((contact) => contact.isPrimary && contact.active)
                      const relationCount = Object.values(provider.relations).reduce((total, count) => total + count, 0)
                      return (
                        <tr key={provider.id} className="border-b border-white/10 last:border-0">
                          <td className="px-3 py-4">
                            <Link href={`/providers/${provider.id}`} className="font-medium text-foreground hover:text-blue-300">
                              {provider.name}
                            </Link>
                            <p className="mt-1 text-xs text-muted-foreground">{provider.legalName ?? provider.taxId ?? "Sin datos fiscales"}</p>
                          </td>
                          <td className="px-3 py-4">
                            <div className="flex max-w-sm flex-wrap gap-1.5">
                              {provider.offerings.filter((offering) => offering.active).slice(0, 3).map((offering) => (
                                <StatusBadge key={offering.id} tone="info">{offering.name}</StatusBadge>
                              ))}
                              {provider.offerings.filter((offering) => offering.active).length > 3 ? (
                                <StatusBadge>+{provider.offerings.filter((offering) => offering.active).length - 3}</StatusBadge>
                              ) : null}
                              {provider.offerings.every((offering) => !offering.active) ? <span className="text-muted-foreground">Sin ofertas</span> : null}
                            </div>
                          </td>
                          <td className="px-3 py-4 text-muted-foreground">
                            {primaryContact?.name ?? "Sin contacto"}
                            {primaryContact?.role ? <p className="mt-1 text-xs">{primaryContact.role}</p> : null}
                          </td>
                          <td className="px-3 py-4 text-muted-foreground">{relationCount} registros</td>
                          <td className="px-3 py-4"><StatusBadge tone={provider.active ? "success" : "neutral"}>{provider.active ? "Activo" : "Inactivo"}</StatusBadge></td>
                          <td className="px-3 py-4">
                            <div className="flex justify-end gap-2">
                              <Button asChild size="sm" variant="outline"><Link href={`/providers/${provider.id}`}><Eye aria-hidden="true" />Consultar</Link></Button>
                              <Button asChild size="sm" variant="outline"><Link href={`/providers/${provider.id}/edit`}><Pencil aria-hidden="true" />Editar</Link></Button>
                              <ProviderStatusForm id={provider.id} active={provider.active} />
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </section>
      </div>
    </AppLayout>
  )
}
