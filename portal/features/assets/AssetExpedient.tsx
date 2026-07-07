"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"

import { PropertyGrid } from "@/components/expedient/PropertyGrid"
import { PropertyItem } from "@/components/expedient/PropertyItem"
import { EntityExpedient } from "@/components/entities/EntityExpedient"
import { EntityHeader } from "@/components/entities/EntityHeader"
import { EntityNavigation } from "@/components/entities/EntityNavigation"
import { EntitySection } from "@/components/entities/EntitySection"
import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/EmptyState"
import { ErrorState } from "@/components/ui/ErrorState"
import { StatusBadge } from "@/components/ui/StatusBadge"
import { useAssets } from "@/hooks/useAssets"

import { assetStatusTones } from "./asset-status"
import { expedientSections } from "./expedient-sections"

interface AssetExpedientProps {
  assetCode: string
}

const unregisteredLocation = "Sin ubicación registrada"

export function AssetExpedient({ assetCode }: AssetExpedientProps) {
  const { assets } = useAssets()
  const asset = assets.find((item) => item.code === assetCode)

  if (!asset) {
    return (
      <AppLayout>
        <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <ErrorState
            title="Activo no encontrado"
            description="No existe un activo registrado con el código solicitado."
            action={
              <Button asChild variant="outline">
                <Link href="/assets">Volver a Activos TI</Link>
              </Button>
            }
          />
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">
            Inicio
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/assets" className="transition-colors hover:text-foreground">
            Activos TI
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">Expediente</span>
        </nav>

        <EntityExpedient
          header={
            <EntityHeader
              className="mt-6"
              name={asset.name}
              code={asset.code}
              status={
                <StatusBadge tone={assetStatusTones[asset.status]}>
                  {asset.status}
                </StatusBadge>
              }
              type={asset.type}
              location={unregisteredLocation}
              summaryTitle="Resumen del activo"
              codeLabel="Código del activo"
              typeLabel="Tipo de activo"
              actions={
                <Button asChild variant="outline" size="lg">
                  <Link href="/assets">
                    <ArrowLeft aria-hidden="true" />
                    Volver a Activos TI
                  </Link>
                </Button>
              }
            />
          }
          navigation={
            <EntityNavigation
              className="mt-6"
              items={expedientSections.map((section) => ({
                id: section.id,
                label: section.label,
                active: section.enabled,
              }))}
            />
          }
        >
          <div className="mt-6 space-y-6">
            <EntitySection
              id="informacion-general"
              headingId="informacion-general-titulo"
              title="Información General"
              description="Datos principales de identificación y situación actual del activo."
            >
              <PropertyGrid>
                <PropertyItem label="Nombre" value={asset.name} />
                <PropertyItem label="Código" value={asset.code} />
                <PropertyItem
                  label="Estado"
                  value={
                    <StatusBadge tone={assetStatusTones[asset.status]}>
                      {asset.status}
                    </StatusBadge>
                  }
                />
                <PropertyItem label="Tipo de activo" value={asset.type} />
                <PropertyItem label="Ubicación" value={unregisteredLocation} />
                <PropertyItem label="Usuario asignado" value={asset.responsible} />
              </PropertyGrid>
            </EntitySection>

            {expedientSections
              .filter((section) => !section.enabled)
              .map((section) => (
                <EntitySection
                  key={section.id}
                  id={section.id}
                  headingId={`${section.id}-titulo`}
                  title={section.label}
                >
                  <EmptyState
                    title={section.label}
                    description="Esta sección estará disponible en próximos Sprint."
                  />
                </EntitySection>
              ))}
          </div>
        </EntityExpedient>
      </div>
    </AppLayout>
  )
}
