import * as React from "react"

import { cn } from "@/lib/utils"

import { SectionTitle } from "./SectionTitle"

export interface SectionHeaderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode
  headingId?: string
  badge?: React.ReactNode
  actions?: React.ReactNode
}

export function SectionHeader({
  title,
  headingId,
  badge,
  actions,
  className,
  ...props
}: SectionHeaderProps) {
  if (!badge && !actions && !className) {
    return <SectionTitle id={headingId}>{title}</SectionTitle>
  }

  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      <SectionTitle id={headingId}>{title}</SectionTitle>
      {badge}
      {actions ? <div className="ml-auto">{actions}</div> : null}
    </div>
  )
}
