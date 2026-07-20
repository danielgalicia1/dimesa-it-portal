import * as React from "react"
import { ChevronDown } from "lucide-react"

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
  collapsible = true,
  defaultOpen = true,
  className,
  ...props
}: EntitySectionProps) {
  if (!collapsible) {
    return (
      <Card className={className} collapsible={false} {...props}>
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

  return (
    <Card className={className} collapsible={false} {...props}>
      <details
        open={defaultOpen}
        className="group/entity-section"
        data-collapsible="entity-section"
      >
        <summary
          className="-m-2 flex cursor-pointer list-none items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
          data-collapsible-trigger="entity-section"
        >
          <div className="min-w-0 flex-1">
            <SectionHeader
              title={title}
              headingId={headingId}
              badge={badge}
            />
            {description ? (
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="hidden sm:inline">
              <span className="group-open/entity-section:hidden">Expandir</span>
              <span className="hidden group-open/entity-section:inline">Minimizar</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-open/entity-section:rotate-180"
            />
          </span>
        </summary>
        {actions ? <div className="mt-4 flex justify-end">{actions}</div> : null}
        <div className="mt-4">{children}</div>
      </details>
    </Card>
  )
}
