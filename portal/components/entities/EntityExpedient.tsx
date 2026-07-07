import * as React from "react"

import { cn } from "@/lib/utils"

export interface EntityExpedientProps
  extends React.HTMLAttributes<HTMLDivElement> {
  header: React.ReactNode
  navigation: React.ReactNode
}

export function EntityExpedient({
  header,
  navigation,
  children,
  className,
  ...props
}: EntityExpedientProps) {
  return (
    <div className={cn(className)} {...props}>
      {header}
      {navigation}
      {children}
    </div>
  )
}
