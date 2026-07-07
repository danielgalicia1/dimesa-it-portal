import * as React from "react"

import { Card } from "@/components/ui/Card"
import { InfoGrid } from "@/components/ui/InfoGrid"
import { InfoItem } from "@/components/ui/InfoItem"
import { PageHeader } from "@/components/ui/PageHeader"
import { cn } from "@/lib/utils"

export interface EntityHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  name: React.ReactNode
  code: React.ReactNode
  status: React.ReactNode
  type: React.ReactNode
  location: React.ReactNode
  actions?: React.ReactNode
  summaryTitle?: React.ReactNode
  codeLabel?: React.ReactNode
  typeLabel?: React.ReactNode
}

export function EntityHeader({
  name,
  code,
  status,
  type,
  location,
  actions,
  summaryTitle = "Resumen de la entidad",
  codeLabel = "Código",
  typeLabel = "Tipo",
  className,
  ...props
}: EntityHeaderProps) {
  return (
    <div className={cn(className)} {...props}>
      <PageHeader
        title={name}
        description={<>{codeLabel}: {code}</>}
        actions={actions}
      />
      <Card className="mt-8" title={summaryTitle}>
        <InfoGrid>
          <InfoItem label="Estado" value={status} />
          <InfoItem label={typeLabel} value={type} />
          <InfoItem label="Ubicación" value={location} />
        </InfoGrid>
      </Card>
    </div>
  )
}
