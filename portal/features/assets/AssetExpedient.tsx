"use client"

import { ArrowLeft, MapPin, Pencil, Trash2 } from "lucide-react"
import Link from "next/link"

import { PropertyGrid } from "@/components/expedient/PropertyGrid"
import { PropertyItem } from "@/components/expedient/PropertyItem"
import { EntityExpedient } from "@/components/entities/EntityExpedient"
import { EntityHeader } from "@/components/entities/EntityHeader"
import { EntityNavigation } from "@/components/entities/EntityNavigation"
import { EntitySection } from "@/components/entities/EntitySection"
import { EntityTimeline } from "@/components/entities/EntityTimeline"
import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/EmptyState"
import { StatusBadge } from "@/components/ui/StatusBadge"
import type { AssetCatalogs, AssetExpedientData } from "@/types/asset"

import { AssignmentForm } from "./AssignmentForm"
import { assetStatusLabels, assetStatusTones } from "./asset-status"
import { expedientSections } from "./expedient-sections"
import { MaintenanceForm } from "./MaintenanceForm"
import { OperationForm } from "./OperationForm"
import { RetireAssetForm, retirementReasonLabels } from "./RetireAssetForm"

interface AssetExpedientProps {
  data: AssetExpedientData
  catalogs: AssetCatalogs
}
const technicalLabels: Record<string, string> = {
  processor: "Procesador",
  ram_gb: "Memoria RAM (GB)",
  storage: "Almacenamiento",
  operating_system: "Sistema operativo",
  ip_address: "Dirección IP",
  technology: "Tecnología",
  print_count: "Contador de impresiones",
  size_inches: "Tamaño (pulgadas)",
  resolution: "Resolución",
}

function formatDate(value: string | null) {
  if (!value) return "No registrada"
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value))
}

function technicalEntries(profile: AssetExpedientData["asset"]["technicalProfile"]) {
  if (!profile || Array.isArray(profile) || typeof profile !== "object") return []
  return Object.entries(profile).map(([key, value]) => ({
    key,
    label: technicalLabels[key] ?? key,
    value: typeof value === "object" ? JSON.stringify(value) : String(value),
  }))
}

export function AssetExpedient({ data, catalogs }: AssetExpedientProps) {
  const { asset, currentAssignment, activeMaintenance, history } = data
  const hardware = technicalEntries(asset.technicalProfile)

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/assets" className="transition-colors hover:text-foreground">Activos TI</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">{asset.code}</span>
        </nav>

        <EntityExpedient
          header={
            <EntityHeader
              className="mt-6"
              name={asset.name}
              code={asset.code}
              status={<StatusBadge tone={assetStatusTones[asset.status]}>{assetStatusLabels[asset.status]}</StatusBadge>}
              type={asset.type}
              location={asset.location}
              summaryTitle="Resumen del activo"
              codeLabel="Código del activo"
              typeLabel="Tipo de activo"
              actions={
                <div className="flex flex-wrap gap-2">
                  {asset.status !== "retired" ? (
                    <>
                      <Button asChild variant="outline" size="lg">
                        <Link href={`/assets/${encodeURIComponent(asset.code)}/edit`}>
                          <Pencil aria-hidden="true" /> Editar
                        </Link>
                      </Button>
                      <Button asChild variant="destructive" size="lg">
                        <a href="#baja-activo"><Trash2 aria-hidden="true" /> Dar de baja</a>
                      </Button>
                    </>
                  ) : null}
                  {["registered", "preparing", "available", "in_operation"].includes(asset.status) ? (
                    <Button asChild variant="outline" size="lg">
                      <a href="#operacion">
                        <MapPin aria-hidden="true" /> {asset.status === "in_operation" ? "Ubicación operativa" : "Poner en operación"}
                      </a>
                    </Button>
                  ) : null}
                  <Button asChild variant="outline" size="lg">
                    <Link href="/assets"><ArrowLeft aria-hidden="true" /> Volver</Link>
                  </Button>
                </div>
              }
            />
          }
          navigation={
            <EntityNavigation
              className="mt-6"
              items={expedientSections.map((section) => ({ id: section.id, label: section.label, active: section.enabled }))}
            />
          }
        >
          <div className="mt-6 space-y-6">
            <EntitySection id="informacion-general" headingId="informacion-general-titulo" title="Información General" description="Datos principales de identificación y situación actual del activo.">
              <PropertyGrid>
                <PropertyItem label="Nombre" value={asset.name} />
                <PropertyItem label="Código" value={asset.code} />
                <PropertyItem label="Estado" value={<StatusBadge tone={assetStatusTones[asset.status]}>{assetStatusLabels[asset.status]}</StatusBadge>} />
                <PropertyItem label="Tipo de activo" value={asset.type} />
                <PropertyItem label="Marca y modelo" value={`${asset.brand} ${asset.model}`} />
                <PropertyItem label="Número de serie" value={asset.serialNumber ?? "No registrado"} />
                <PropertyItem label="Ubicación" value={asset.location} />
                <PropertyItem label="Área" value={asset.area ?? "Sin área"} />
                <PropertyItem label="Proveedor" value={asset.provider ?? "Sin proveedor"} />
                <PropertyItem label="Fecha de adquisición" value={asset.acquiredOn ?? "No registrada"} />
              </PropertyGrid>
            </EntitySection>

            <EntitySection id="operacion" headingId="operacion-titulo" title="Operación" description="Ubicación y área de activos compartidos o de infraestructura sin usuario individual.">
              <OperationForm
                asset={asset}
                catalogs={catalogs}
                hasActiveAssignment={Boolean(currentAssignment)}
                hasActiveMaintenance={Boolean(activeMaintenance)}
              />
            </EntitySection>

            <EntitySection id="usuario-asignado" headingId="usuario-asignado-titulo" title="Usuario Asignado" description="Asignación vigente y proceso de devolución o reasignación.">
              {currentAssignment ? (
                <PropertyGrid className="mb-5">
                  <PropertyItem label="Usuario" value={currentAssignment.personName} />
                  <PropertyItem label="Fecha de asignación" value={formatDate(currentAssignment.assignedAt)} />
                  <PropertyItem label="Notas" value={currentAssignment.notes ?? "Sin notas"} />
                </PropertyGrid>
              ) : null}
              <AssignmentForm asset={asset} assignment={currentAssignment} catalogs={catalogs} />
            </EntitySection>

            <EntitySection id="hardware" headingId="hardware-titulo" title="Hardware" description="Perfil técnico aplicable al tipo de activo.">
              {hardware.length ? (
                <PropertyGrid>{hardware.map((item) => <PropertyItem key={item.key} label={item.label} value={item.value} />)}</PropertyGrid>
              ) : (
                <EmptyState title="Sin perfil técnico" description="Edita el activo para registrar sus características técnicas." />
              )}
            </EntitySection>

            <EntitySection id="mantenimiento" headingId="mantenimiento-titulo" title="Mantenimiento" description="Apertura, seguimiento y cierre de trabajos preventivos o correctivos.">
              {activeMaintenance ? (
                <PropertyGrid className="mb-5">
                  <PropertyItem label="Tipo" value={activeMaintenance.type === "preventive" ? "Preventivo" : "Correctivo"} />
                  <PropertyItem label="Motivo" value={activeMaintenance.reason} />
                  <PropertyItem label="Inicio" value={formatDate(activeMaintenance.startedAt)} />
                  <PropertyItem label="Proveedor" value={activeMaintenance.providerName ?? "Interno"} />
                </PropertyGrid>
              ) : null}
              <MaintenanceForm asset={asset} maintenance={activeMaintenance} catalogs={catalogs} />
            </EntitySection>

            <EntitySection id="baja-activo" headingId="baja-activo-titulo" title="Baja del Activo" description="Retiro definitivo del inventario operativo con trazabilidad obligatoria.">
              {asset.status === "retired" ? (
                <PropertyGrid>
                  <PropertyItem label="Estado" value={<StatusBadge tone="neutral">Baja</StatusBadge>} />
                  <PropertyItem label="Motivo" value={asset.retirementReason ? retirementReasonLabels[asset.retirementReason] ?? asset.retirementReason : "No registrado"} />
                  <PropertyItem label="Fecha de baja" value={formatDate(asset.retiredAt)} />
                  <PropertyItem label="Observaciones" value={asset.retirementNotes ?? "Sin observaciones"} />
                </PropertyGrid>
              ) : (
                <RetireAssetForm
                  asset={asset}
                  hasActiveAssignment={Boolean(currentAssignment)}
                  hasActiveMaintenance={Boolean(activeMaintenance)}
                />
              )}
            </EntitySection>

            <EntitySection id="historial" headingId="historial-titulo" title="Historial" description="Registro automático e inmutable de acciones relevantes.">
              <div className="space-y-3">
                {history.length ? history.map((event) => (
                  <EntityTimeline
                    key={event.id}
                    title={event.description}
                    description={`${event.actorName} · ${event.eventType}`}
                    timestamp={formatDate(event.createdAt)}
                    indicator={<span className="block size-2.5 rounded-full bg-blue-400" aria-hidden="true" />}
                  >
                    {event.previousStatus || event.newStatus ? (
                      <p className="text-xs text-muted-foreground">
                        {event.previousStatus ? assetStatusLabels[event.previousStatus] : "Inicio"} → {event.newStatus ? assetStatusLabels[event.newStatus] : "Sin cambio"}
                      </p>
                    ) : null}
                  </EntityTimeline>
                )) : <EmptyState title="Sin eventos" description="El Historial se generará automáticamente con las operaciones del activo." />}
              </div>
            </EntitySection>

            {expedientSections.filter((section) => !section.enabled).map((section) => (
              <EntitySection key={section.id} id={section.id} headingId={`${section.id}-titulo`} title={section.label}>
                <EmptyState title={section.label} description="La base de datos de esta sección está preparada; su interfaz se implementará en un Sprint posterior." />
              </EntitySection>
            ))}
          </div>
        </EntityExpedient>
      </div>
    </AppLayout>
  )
}
