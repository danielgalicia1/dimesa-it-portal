import * as React from "react"

import { cn } from "@/lib/utils"

export function InfoGrid({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("grid gap-3 text-sm sm:grid-cols-3", className)}
      {...props}
    />
  )
}
