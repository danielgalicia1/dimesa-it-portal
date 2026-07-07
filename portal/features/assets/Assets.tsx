"use client"

import { Plus, Search } from "lucide-react"
import Link from "next/link"

import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import { useAssets } from "@/hooks/useAssets"

import { assetStatusTones } from "./asset-status"

export function Assets() {
  const { assets, source } = useAssets()

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">
            Inicio
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">Activos TI</span>
        </nav>

        <PageHeader
          className="mt-6"
          title="Activos TI"
          description="Administra el ciclo de vida de los activos tecnológicos."
          actions={
            <Button type="button" size="lg">
              <Plus aria-hidden="true" />
              Nuevo Activo
            </Button>
          }
        />

        <Card className="mt-8" title="Estado de datos">
          <InfoGrid>
            <InfoItem label="Fuente" value="AssetProvider" indicator="●" />
            <InfoItem label="Activos cargados" value={assets.length} />
            <InfoItem label="Origen" value={source} />
          </InfoGrid>
        </Card>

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

          <Card>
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
                        <Link
                          href={`/assets/${encodeURIComponent(asset.code)}`}
                          className="transition-colors hover:text-blue-200 hover:underline"
                        >
                          {asset.code}
                        </Link>
                      </td>
                      <td className="break-words px-2 py-4 font-medium text-foreground sm:px-3">
                        {asset.name}
                      </td>
                      <td className="hidden px-3 py-4 text-muted-foreground md:table-cell">{asset.type}</td>
                      <td className="px-2 py-4 sm:px-3">
                        <StatusBadge tone={assetStatusTones[asset.status]}>
                          {asset.status}
                        </StatusBadge>
                      </td>
                      <td className="hidden px-3 py-4 text-muted-foreground lg:table-cell">
                        {asset.responsible}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </Card>
        </section>
      </div>
    </AppLayout>
  )
}
