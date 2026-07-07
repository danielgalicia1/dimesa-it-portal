import * as React from "react"

import { cn } from "@/lib/utils"

export interface InfoItemProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  label: React.ReactNode
  value: React.ReactNode
  indicator?: React.ReactNode
}

export function InfoItem({
  label,
  value,
  indicator,
  className,
  ...props
}: InfoItemProps) {
  return (
    <p className={cn("text-muted-foreground", className)} {...props}>
      {indicator ? (
        <span className="mr-2 text-emerald-400" aria-hidden="true">
          {indicator}
        </span>
      ) : null}
      {label}: <span className="font-medium text-foreground">{value}</span>
    </p>
  )
}
