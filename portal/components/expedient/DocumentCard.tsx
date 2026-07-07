import * as React from "react"
import { FileText } from "lucide-react"

import { ActionBar } from "@/components/ui/ActionBar"
import { Card, type CardProps } from "@/components/ui/Card"

export interface DocumentCardProps
  extends Omit<CardProps, "title" | "description"> {
  name: React.ReactNode
  type?: React.ReactNode
  metadata?: React.ReactNode
  icon?: React.ReactNode
  actions?: React.ReactNode
}

export function DocumentCard({
  name,
  type,
  metadata,
  icon,
  actions,
  children,
  ...props
}: DocumentCardProps) {
  return (
    <Card {...props}>
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
          {icon ?? <FileText className="size-4" aria-hidden="true" />}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-foreground">{name}</h3>
          {type ? <p className="mt-1 text-sm text-muted-foreground">{type}</p> : null}
          {metadata ? <div className="mt-2 text-xs text-muted-foreground">{metadata}</div> : null}
          {children ? <div className="mt-4">{children}</div> : null}
          {actions ? <ActionBar className="mt-4">{actions}</ActionBar> : null}
        </div>
      </div>
    </Card>
  )
}
