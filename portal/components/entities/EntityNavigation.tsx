import * as React from "react"

import { ActionBar } from "@/components/ui/ActionBar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"

export interface EntityNavigationItem {
  id: string
  label: React.ReactNode
  active?: boolean
}

export interface EntityNavigationProps {
  items: readonly EntityNavigationItem[]
  title?: React.ReactNode
  className?: string
  ariaLabel?: string
}

export function EntityNavigation({
  items,
  title = "Secciones del expediente",
  className,
  ariaLabel = "Navegación del expediente",
}: EntityNavigationProps) {
  return (
    <Card className={className} title={title}>
      <ActionBar className="gap-2" aria-label={ariaLabel}>
        {items.map((item) => (
          <Button
            key={item.id}
            asChild
            variant={item.active ? "default" : "outline"}
            size="sm"
          >
            <a href={`#${item.id}`}>{item.label}</a>
          </Button>
        ))}
      </ActionBar>
    </Card>
  )
}
