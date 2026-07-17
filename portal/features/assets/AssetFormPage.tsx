import Link from "next/link"

import { AppLayout } from "@/components/layout/AppLayout"
import { PageHeader } from "@/components/ui/PageHeader"
import type { Asset, AssetCatalogs } from "@/types/asset"

import { AssetForm } from "./AssetForm"

interface AssetFormPageProps {
  asset?: Asset
  catalogs: AssetCatalogs
}

export function AssetFormPage({ asset, catalogs }: AssetFormPageProps) {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/assets" className="transition-colors hover:text-foreground">Activos TI</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">{asset ? "Editar" : "Nuevo"}</span>
        </nav>

        <PageHeader
          className="my-6"
          title={asset ? `Editar ${asset.code}` : "Nuevo Activo TI"}
          description={asset
            ? "Actualiza la información general y el perfil técnico autorizado."
            : "Registra la identidad del Activo TI. La ubicación inicial es opcional y el área se define al ponerlo en operación."}
        />

        <AssetForm asset={asset} catalogs={catalogs} />
      </div>
    </AppLayout>
  )
}
