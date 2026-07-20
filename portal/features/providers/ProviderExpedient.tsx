import { Building2, Pencil } from "lucide-react"
import Link from "next/link"

import { AppLayout } from "@/components/layout/AppLayout"
import { EntityExpedient } from "@/components/entities/EntityExpedient"
import { EntityNavigation } from "@/components/entities/EntityNavigation"
import { EntityRelations } from "@/components/entities/EntityRelations"
import { EntitySection } from "@/components/entities/EntitySection"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { EmptyState } from "@/components/ui/EmptyState"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import { assetStatusLabels } from "@/features/assets/asset-status"
import type { ProviderExpedientData } from "@/types/provider"
import {
  providerOfferingCategoryLabels,
  providerOfferingTypeLabels,
} from "@/types/provider"

import { ProviderContactForm } from "./ProviderContactForm"
import { ProviderOfferingForm } from "./ProviderOfferingForm"
import { ProviderStatusForm } from "./ProviderStatusForm"

interface ProviderExpedientProps {
  data: ProviderExpedientData
}

const navigationItems = [
  { id: "general", label: "Información general", active: true },
  { id: "contacts", label: "Contactos" },
  { id: "offerings", label: "Productos y servicios" },
  { id: "relations", label: "Relaciones" },
]

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" }).format(new Date(`${value}T00:00:00`))
}

export function ProviderExpedient({ data }: ProviderExpedientProps) {
  const { provider, assets, maintenances, licenses, warranties } = data
  const primaryContact = provider.contacts.find((contact) => contact.isPrimary && contact.active)

  const header = (
    <div>
      <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
        <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/providers" className="transition-colors hover:text-foreground">Proveedores</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-foreground" aria-current="page">{provider.name}</span>
      </nav>
      <PageHeader
        className="mt-6"
        eyebrow={<><Building2 className="size-4" aria-hidden="true" />Expediente del Proveedor</>}
        title={provider.name}
        description={provider.legalName ?? "Proveedor de productos y servicios de TI"}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline"><Link href={`/providers/${provider.id}/edit`}><Pencil aria-hidden="true" />Editar</Link></Button>
            <ProviderStatusForm id={provider.id} active={provider.active} />
          </div>
        }
      />
      <Card className="mt-8" title="Resumen del Proveedor">
        <InfoGrid>
          <InfoItem label="Estado" value={<StatusBadge tone={provider.active ? "success" : "neutral"}>{provider.active ? "Activo" : "Inactivo"}</StatusBadge>} />
          <InfoItem label="RFC" value={provider.taxId ?? "No registrado"} />
          <InfoItem label="Contacto principal" value={primaryContact?.name ?? "No registrado"} />
          <InfoItem label="Productos y servicios" value={provider.offerings.filter((offering) => offering.active).length} />
          <InfoItem label="Activos relacionados" value={provider.relations.assets} />
          <InfoItem label="Operaciones relacionadas" value={provider.relations.maintenances + provider.relations.licenses + provider.relations.warranties} />
        </InfoGrid>
      </Card>
    </div>
  )

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <EntityExpedient
          header={header}
          navigation={<EntityNavigation className="mt-6" items={navigationItems} />}
        >
          <div className="mt-6 space-y-6">
            <EntitySection id="general" title="Información general">
              <InfoGrid className="sm:grid-cols-2 lg:grid-cols-3">
                <InfoItem label="Nombre comercial" value={provider.name} />
                <InfoItem label="Razón social" value={provider.legalName ?? "No registrada"} />
                <InfoItem label="Correo general" value={provider.email ?? "No registrado"} />
                <InfoItem label="Teléfono general" value={provider.phone ?? "No registrado"} />
                <InfoItem label="Sitio web" value={provider.website ? <a className="text-blue-300 hover:underline" href={provider.website} target="_blank" rel="noreferrer">{provider.website}</a> : "No registrado"} />
                <InfoItem label="Notas" value={provider.notes ?? "Sin notas"} />
              </InfoGrid>
            </EntitySection>

            <EntitySection id="contacts" title="Contactos" description="Personas o áreas comerciales, de soporte y facturación.">
              <div className="grid gap-4 xl:grid-cols-2">
                <ProviderContactForm providerId={provider.id} />
                {provider.contacts.map((contact) => <ProviderContactForm key={contact.id} providerId={provider.id} contact={contact} />)}
              </div>
            </EntitySection>

            <EntitySection id="offerings" title="Productos y servicios" description="Catálogo de lo que el Proveedor suministra al Departamento de TI.">
              <div className="grid gap-4 xl:grid-cols-2">
                <ProviderOfferingForm providerId={provider.id} />
                {provider.offerings.map((offering) => <ProviderOfferingForm key={offering.id} providerId={provider.id} offering={offering} />)}
              </div>
            </EntitySection>

            <EntityRelations id="relations" description="Registros operativos que conservan referencia a este Proveedor.">
              <div className="grid gap-4 xl:grid-cols-2">
                <Card title={`Activos (${assets.length})`}>
                  {assets.length === 0 ? <EmptyState title="Sin Activos relacionados" /> : (
                    <ul className="space-y-3">
                      {assets.map((asset) => (
                        <li key={asset.id} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                          <div><Link href={`/assets/${encodeURIComponent(asset.code)}`} className="font-medium text-blue-300 hover:underline">{asset.code}</Link><p className="text-sm text-muted-foreground">{asset.name}</p></div>
                          <StatusBadge>{assetStatusLabels[asset.status as keyof typeof assetStatusLabels] ?? asset.status}</StatusBadge>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
                <Card title={`Mantenimientos (${maintenances.length})`}>
                  {maintenances.length === 0 ? <EmptyState title="Sin Mantenimientos relacionados" /> : (
                    <ul className="space-y-3">
                      {maintenances.map((maintenance) => (
                        <li key={maintenance.id} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                          <Link href={`/assets/${encodeURIComponent(maintenance.assetCode)}`} className="font-medium text-blue-300 hover:underline">{maintenance.assetCode} · {maintenance.assetName}</Link>
                          <p className="mt-1 text-sm text-muted-foreground">{maintenance.reason}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
                <Card title={`Licencias (${licenses.length})`}>
                  {licenses.length === 0 ? <EmptyState title="Sin Licencias relacionadas" /> : (
                    <ul className="space-y-3">
                      {licenses.map((license) => (
                        <li key={license.id} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                          <div><p className="font-medium text-foreground">{license.product}</p><p className="text-sm text-muted-foreground">{license.modality}{license.expiresOn ? ` · vence ${formatDate(license.expiresOn)}` : ""}</p></div>
                          <StatusBadge tone={license.active ? "success" : "neutral"}>{license.active ? "Activa" : "Inactiva"}</StatusBadge>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
                <Card title={`Garantías (${warranties.length})`}>
                  {warranties.length === 0 ? <EmptyState title="Sin Garantías relacionadas" /> : (
                    <ul className="space-y-3">
                      {warranties.map((warranty) => (
                        <li key={warranty.id} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                          <Link href={`/assets/${encodeURIComponent(warranty.assetCode)}`} className="font-medium text-blue-300 hover:underline">{warranty.assetCode} · {warranty.assetName}</Link>
                          <p className="mt-1 text-sm text-muted-foreground">{warranty.warrantyType} · vence {formatDate(warranty.expiresOn)}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </div>
              {provider.offerings.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {provider.offerings.map((offering) => (
                    <StatusBadge key={offering.id} tone={offering.active ? "info" : "neutral"}>
                      {offering.name} · {providerOfferingTypeLabels[offering.offeringType]} · {providerOfferingCategoryLabels[offering.category]}
                    </StatusBadge>
                  ))}
                </div>
              ) : null}
            </EntityRelations>
          </div>
        </EntityExpedient>
      </div>
    </AppLayout>
  )
}
