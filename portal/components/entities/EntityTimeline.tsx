import * as React from "react"

import { Card, type CardProps } from "@/components/ui/Card"

export interface EntityTimelineProps
  extends Omit<CardProps, "title" | "description"> {
  title: React.ReactNode
  description?: React.ReactNode
  timestamp: React.ReactNode
  indicator?: React.ReactNode
}

export function EntityTimeline({
  title,
  description,
  timestamp,
  indicator,
  children,
  ...props
}: EntityTimelineProps) {
  return (
    <Card {...props}>
      <div className="flex items-start gap-3">
        {indicator ? <div className="mt-1 shrink-0">{indicator}</div> : null}
        <div className="min-w-0 flex-1">
          <div className="sm:flex sm:items-start sm:justify-between sm:gap-4">
            <h3 className="font-semibold text-foreground">{title}</h3>
            <time className="mt-1 block shrink-0 text-xs text-muted-foreground sm:mt-0">
              {timestamp}
            </time>
          </div>
          {description ? (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          ) : null}
          {children ? <div className="mt-4">{children}</div> : null}
        </div>
      </div>
    </Card>
  )
}
