"use client"

import Link from "next/link"
import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import type { Asset, AssetCatalogs } from "@/types/asset"

import { initialAssetActionState } from "./action-state"
import { saveAssetAction } from "./actions"

interface AssetFormProps {
  asset?: Asset
  catalogs: AssetCatalogs
}

const inputClassName = "mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0d1117] px-3 text-sm text-foreground outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"

function technicalValue(asset: Asset | undefined, key: string) {
  const profile = asset?.technicalProfile
  if (!profile || Array.isArray(profile) || typeof profile !== "object") return ""
  const value = profile[key]
  return typeof value === "string" || typeof value === "number" ? value : ""
}

export function AssetForm({ asset, catalogs }: AssetFormProps) {
  const [state, action, pending] = useActionState(saveAssetAction, initialAssetActionState)

  return (
    <form action={action} className="space-y-6">
      {asset ? <input type="hidden" name="id" value={asset.id} /> : null}

      <Card title="Identificación" description="Información común y obligatoria del Activo TI.">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Número de inventario
            <input required name="inventoryNumber" defaultValue={asset?.code} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Nombre
            <input required name="name" defaultValue={asset?.name} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Tipo de activo
            <select required name="assetTypeId" defaultValue={asset?.typeId ?? ""} className={inputClassName}>
              <option value="" disabled>Selecciona un tipo</option>
              {catalogs.assetTypes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-foreground">
            Marca
            <input required name="brand" defaultValue={asset?.brand} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Modelo
            <input required name="model" defaultValue={asset?.model} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Número de serie
            <input name="serialNumber" defaultValue={asset?.serialNumber ?? ""} className={inputClassName} />
          </label>
          {asset?.status === "in_operation" ? (
            <>
              <input type="hidden" name="locationId" value={asset.locationId ?? ""} />
              <input type="hidden" name="areaId" value={asset.areaId ?? ""} />
              <p className="rounded-lg border border-blue-400/20 bg-blue-400/10 p-3 text-sm text-blue-100 md:col-span-2">
                La ubicación y el área se administran desde la sección Operación del expediente.
              </p>
            </>
          ) : (
            <>
              <label className="text-sm font-medium text-foreground">
                {asset ? "Ubicación" : "Ubicación inicial (opcional)"}
                <select name="locationId" defaultValue={asset?.locationId ?? ""} className={inputClassName}>
                  <option value="">Sin ubicación</option>
                  {catalogs.locations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
              {asset ? <input type="hidden" name="areaId" value={asset.areaId ?? ""} /> : null}
            </>
          )}
          <label className="text-sm font-medium text-foreground">
            Proveedor de adquisición
            <select name="acquisitionProviderId" defaultValue={asset?.providerId ?? ""} className={inputClassName}>
              <option value="">Sin proveedor</option>
              {catalogs.providers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-foreground">
            Fecha de adquisición
            <input type="date" name="acquiredOn" defaultValue={asset?.acquiredOn ?? ""} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Costo de adquisición (MXN)
            <input type="number" min="0" step="0.01" name="acquisitionCost" defaultValue={asset?.acquisitionCost ?? ""} className={inputClassName} />
          </label>
        </div>
      </Card>

      <Card title="Perfil técnico" description="Campos técnicos iniciales; solo se guardan los valores capturados.">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-foreground">
            Procesador
            <input name="processor" defaultValue={technicalValue(asset, "processor")} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Memoria RAM (GB)
            <input type="number" min="0" name="ramGb" defaultValue={technicalValue(asset, "ram_gb")} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Almacenamiento
            <input name="storage" defaultValue={technicalValue(asset, "storage")} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Sistema operativo
            <input name="operatingSystem" defaultValue={technicalValue(asset, "operating_system")} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-foreground">
            Dirección IP
            <input name="ipAddress" defaultValue={technicalValue(asset, "ip_address")} className={inputClassName} />
          </label>
        </div>
      </Card>

      {state.message ? (
        <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap justify-end gap-3">
        <Button asChild type="button" variant="outline">
          <Link href={asset ? `/assets/${encodeURIComponent(asset.code)}` : "/assets"}>Cancelar</Link>
        </Button>
        <Button type="submit" disabled={pending}>{pending ? "Guardando..." : "Guardar activo"}</Button>
      </div>
    </form>
  )
}
