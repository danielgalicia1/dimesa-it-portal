import type { ComponentProps } from "react"

import { InfoGrid } from "@/components/ui/InfoGrid"
import { cn } from "@/lib/utils"

export type PropertyGridProps = ComponentProps<typeof InfoGrid>

export function PropertyGrid({ className, ...props }: PropertyGridProps) {
  return (
    <InfoGrid
      className={cn("sm:grid-cols-2 lg:grid-cols-3", className)}
      {...props}
    />
  )
}
