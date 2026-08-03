"use client"

import { AlertTriangle, CheckCircle2, Download, FileSpreadsheet, RotateCcw, Upload } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"

import { AppLayout } from "@/components/layout/AppLayout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { EmptyState } from "@/components/ui/EmptyState"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatusBadge } from "@/components/ui/StatusBadge"
import type { UserImportBatch, UserImportPreview, UserImportRowStatus } from "@/types/user-import"

import { confirmUserImportAction, previewUserImportAction } from "./actions"

interface UserImportPageProps {
  batches: readonly UserImportBatch[]
}

const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  dateStyle: "medium",
  timeStyle: "short",
})

function statusLabel(status: UserImportRowStatus) {
  if (status === "new") return "Nuevo"
  if (status === "update") return "Actualizar"
  if (status === "unchanged") return "Sin cambios"
  if (status === "duplicate") return "Duplicada"
  return "Con error"
}

function statusTone(status: UserImportRowStatus) {
  if (status === "new") return "success" as const
  if (status === "update") return "info" as const
  if (status === "unchanged") return "neutral" as const
  if (status === "duplicate") return "warning" as const
  return "critical" as const
}

export function UserImportPage({ batches }: UserImportPageProps) {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [csvText, setCsvText] = useState("")
  const [preview, setPreview] = useState<UserImportPreview | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [completed, setCompleted] = useState(false)
  const [isPreviewPending, startPreviewTransition] = useTransition()
  const [isImportPending, startImportTransition] = useTransition()

  function reset() {
    setFile(null)
    setCsvText("")
    setPreview(null)
    setMessage(null)
    setCompleted(false)
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFile(event.target.files?.[0] ?? null)
    setCsvText("")
    setPreview(null)
    setMessage(null)
    setCompleted(false)
  }

  function handlePreview() {
    if (!file) {
      setMessage("Selecciona un archivo CSV.")
      return
    }

    startPreviewTransition(async () => {
      try {
        const text = await file.text()
        const result = await previewUserImportAction({ fileName: file.name, csvText: text })
        setCsvText(text)
        setPreview(result.preview ?? null)
        setMessage(result.message)
      } catch {
        setMessage("No fue posible leer el archivo seleccionado.")
      }
    })
  }

  function handleConfirm() {
    if (!file || !csvText || !preview?.canImport) return
    startImportTransition(async () => {
      const result = await confirmUserImportAction({ fileName: file.name, csvText })
      setMessage(result.message)
      if (result.preview) setPreview(result.preview)
      if (result.success) {
        setCompleted(true)
        setPreview(null)
        router.refresh()
      }
    })
  }

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/users" className="transition-colors hover:text-foreground">Usuarios</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">Carga masiva</span>
        </nav>

        <PageHeader
          className="mt-6"
          eyebrow="Sprint 9"
          title="Carga masiva de Usuarios"
          description="Valida un archivo CSV antes de crear o actualizar Usuarios asignables. No elimina registros ni crea cuentas de acceso."
          actions={
            <Button asChild variant="outline">
              <Link href="/users"><RotateCcw aria-hidden="true" />Volver a Usuarios</Link>
            </Button>
          }
        />

        <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <Card title="1. Preparar archivo" description="Descarga la plantilla UTF-8 compatible con Excel y conserva sus encabezados.">
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild variant="outline">
                  <a href="/users/import/template" download>
                    <Download aria-hidden="true" />Descargar plantilla CSV
                  </a>
                </Button>
                <p className="text-sm text-muted-foreground">
                  Acepta separador por coma o punto y coma. Máximo 500 Usuarios y 1 MB.
                </p>
              </div>
            </Card>

            <Card title="2. Seleccionar y validar" description="La vista previa no modifica la base de datos.">
              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Archivo CSV
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleFileChange}
                    className="h-11 rounded-lg border border-white/10 bg-[#0d1117] px-3 py-2 text-sm text-foreground file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1 file:text-primary-foreground"
                  />
                </label>
                <Button type="button" size="lg" onClick={handlePreview} disabled={!file || isPreviewPending || isImportPending}>
                  <FileSpreadsheet aria-hidden="true" />
                  {isPreviewPending ? "Validando..." : "Generar vista previa"}
                </Button>
              </div>

              {message ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${
                    completed || preview?.canImport
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-100"
                  }`}
                >
                  {completed || preview?.canImport
                    ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    : <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />}
                  <span>{message}</span>
                </div>
              ) : null}
            </Card>

            {preview ? (
              <Card title="3. Vista previa" description="Revisa qué Usuarios serán creados o actualizados antes de confirmar.">
                <InfoGrid className="mb-5 sm:grid-cols-2 lg:grid-cols-5">
                  <InfoItem label="Filas recibidas" value={preview.totalRows} />
                  <InfoItem label="Nuevos" value={preview.newRows} />
                  <InfoItem label="Actualizar" value={preview.updatedRows} />
                  <InfoItem label="Sin cambios" value={preview.unchangedRows} />
                  <InfoItem label="Con error" value={preview.errorRows} />
                </InfoGrid>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                        <th className="px-3 pb-3 font-medium">Fila</th>
                        <th className="px-3 pb-3 font-medium">Número</th>
                        <th className="px-3 pb-3 font-medium">Nombre</th>
                        <th className="px-3 pb-3 font-medium">Correo</th>
                        <th className="px-3 pb-3 font-medium">Área / Ubicación</th>
                        <th className="px-3 pb-3 font-medium">Estado</th>
                        <th className="px-3 pb-3 font-medium">Detalle</th>
                      </tr>
                    </thead>
                    <tbody>
                      {preview.rows.map((row) => (
                        <tr key={row.rowNumber} className="border-b border-white/10 align-top last:border-0">
                          <td className="px-3 py-4 text-muted-foreground">{row.rowNumber}</td>
                          <td className="px-3 py-4 font-medium text-foreground">{row.employeeNumber || "—"}</td>
                          <td className="px-3 py-4 text-foreground">{row.fullName || "—"}</td>
                          <td className="px-3 py-4 text-muted-foreground">{row.email ?? "Sin correo"}</td>
                          <td className="px-3 py-4 text-muted-foreground">
                            <span className="block">{row.area ?? "Sin Área"}</span>
                            <span className="block">{row.location ?? "Sin Ubicación"}</span>
                          </td>
                          <td className="px-3 py-4">
                            <StatusBadge tone={statusTone(row.status)}>{statusLabel(row.status)}</StatusBadge>
                          </td>
                          <td className="max-w-[320px] px-3 py-4 text-muted-foreground">
                            {row.issues.length > 0
                              ? row.issues.join(" ")
                              : row.status === "new"
                                ? "Se creará como Usuario activo."
                                : row.status === "update"
                                  ? "Se actualizarán sus datos y quedará activo."
                                  : "Coincide con la información actual."}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                  <Button type="button" variant="outline" onClick={reset} disabled={isImportPending}>
                    <RotateCcw aria-hidden="true" />Elegir otro archivo
                  </Button>
                  <Button type="button" size="lg" onClick={handleConfirm} disabled={!preview.canImport || isImportPending}>
                    <Upload aria-hidden="true" />
                    {isImportPending ? "Aplicando cambios..." : `Confirmar ${preview.totalRows} Usuarios`}
                  </Button>
                </div>
              </Card>
            ) : null}
          </div>

          <aside className="space-y-6">
            <Card title="Reglas del lote">
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Número de empleado opcional; si se captura, debe ser único.</li>
                <li>• Correo y Ubicación son opcionales.</li>
                <li>• Nombre completo de al menos 3 caracteres.</li>
                <li>• Área y Ubicación deben coincidir exactamente con los catálogos.</li>
                <li>• Coincidencia por clave, correo o nombre único.</li>
                <li>• Los Usuarios existentes se actualizan; no se eliminan ausentes.</li>
                <li>• “Sucursal” se interpreta como Ubicación; “Usuario sugerido” no crea una cuenta.</li>
                <li>• Los Usuarios nuevos quedan activos.</li>
                <li>• Si una fila falla, no se importa ninguna.</li>
                <li>• No se crean cuentas, contraseñas ni roles.</li>
              </ul>
            </Card>

            <Card title="Historial de lotes" description="Últimas importaciones confirmadas.">
              {batches.length === 0 ? (
                <EmptyState
                  title="Sin importaciones"
                  description="El primer lote confirmado aparecerá aquí."
                />
              ) : (
                <div className="space-y-4">
                  {batches.map((batch) => (
                    <article key={batch.id} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="break-all text-sm font-semibold text-foreground">{batch.fileName}</h3>
                        <StatusBadge tone="success">{batch.totalRows}</StatusBadge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {batch.createdCount} nuevos · {batch.updatedCount} actualizados · {batch.unchangedCount} sin cambios
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {batch.importedBy} · {dateFormatter.format(new Date(batch.createdAt))}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </Card>
          </aside>
        </div>
      </div>
    </AppLayout>
  )
}
