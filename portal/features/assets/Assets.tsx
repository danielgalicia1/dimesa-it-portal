"use client"

import { Plus, Search } from "lucide-react"
import Link from "next/link"

import { AppLayout } from "@/components/Layout/AppLayout"
import { AppCard } from "@/components/ui/AppCard"
import { Button } from "@/components/ui/button"
import { PageTitle } from "@/components/ui/PageTitle"
import { useAssets } from "@/hooks/useAssets"
import { cn } from "@/lib/utils"
import type { AssetStatus } from "@/types/asset"

const statusStyles: Record<AssetStatus, string> = {
  Disponible: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  Asignado: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  Mantenimiento: "border-amber-400/20 bg-amber-400/10 text-amber-200",
}

export function Assets() {
  const { assets, source } = useAssets()

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-foreground">
            Inicio
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">Activos TI</span>
        </nav>

        <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <PageTitle>Activos TI</PageTitle>
            <p className="mt-2 text-base text-muted-foreground sm:text-lg">
              Administra el ciclo de vida de los activos tecnológicos.
            </p>
          </div>
          <Button type="button" size="lg">
            <Plus aria-hidden="true" />
            Nuevo Activo
          </Button>
        </header>

        <AppCard className="mt-8" title="Estado de datos">
          <div className="grid gap-3 text-sm sm:grid-cols-3">
            <p className="text-muted-foreground">
              <span className="mr-2 text-emerald-400" aria-hidden="true">●</span>
              Fuente: <span className="font-medium text-foreground">AssetProvider</span>
            </p>
            <p className="text-muted-foreground">
              Activos cargados: <span className="font-medium text-foreground">{assets.length}</span>
            </p>
            <p className="text-muted-foreground">
              Origen: <span className="font-medium text-foreground">{source}</span>
            </p>
          </div>
        </AppCard>

        <section className="mt-6" aria-label="Listado de activos TI">
          <div className="relative mb-4 max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Buscar activos..."
              aria-label="Buscar activos"
              className="h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
            />
          </div>

          <AppCard>
              <table className="w-full table-fixed border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="w-[28%] px-2 pb-3 font-medium sm:w-[24%] sm:px-3 lg:w-[18%]">Código</th>
                    <th className="w-[40%] px-2 pb-3 font-medium sm:px-3 lg:w-[27%]">Nombre</th>
                    <th className="hidden w-[15%] px-3 pb-3 font-medium md:table-cell">Tipo</th>
                    <th className="w-[32%] px-2 pb-3 font-medium sm:px-3 lg:w-[20%]">Estado</th>
                    <th className="hidden w-[20%] px-3 pb-3 font-medium lg:table-cell">Responsable</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.code} className="border-b border-white/10 last:border-0">
                      <td className="break-words px-2 py-4 font-mono text-xs text-blue-300 sm:px-3">
                        {asset.code}
                      </td>
                      <td className="break-words px-2 py-4 font-medium text-foreground sm:px-3">
                        {asset.name}
                      </td>
                      <td className="hidden px-3 py-4 text-muted-foreground md:table-cell">{asset.type}</td>
                      <td className="px-2 py-4 sm:px-3">
                        <span
                          className={cn(
                            "inline-flex max-w-full rounded-full border px-2 py-1 text-xs font-medium sm:px-2.5",
                            statusStyles[asset.status]
                          )}
                        >
                          {asset.status}
                        </span>
                      </td>
                      <td className="hidden px-3 py-4 text-muted-foreground lg:table-cell">
                        {asset.responsible}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </AppCard>
        </section>
      </div>
    </AppLayout>
  )
}
