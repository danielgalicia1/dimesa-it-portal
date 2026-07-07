import * as React from "react"

import { Card, type CardProps } from "@/components/ui/Card"
import { SectionHeader } from "@/components/ui/SectionHeader"

export interface EntitySectionProps
  extends Omit<CardProps, "title" | "description"> {
  title: React.ReactNode
  headingId?: string
  description?: React.ReactNode
  badge?: React.ReactNode
  actions?: React.ReactNode
}

export function EntitySection({
  title,
  headingId,
  description,
  badge,
  actions,
  children,
  className,
  ...props
}: EntitySectionProps) {
  return (
    <Card className={className} {...props}>
      <SectionHeader
        title={title}
        headingId={headingId}
        badge={badge}
        actions={actions}
      />
      {description ? (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      ) : null}
      <div className="mt-4">{children}</div>
    </Card>
  )
}
