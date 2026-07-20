import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  children?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
}

export function Card({
  children,
  title,
  description,
  footer,
  collapsible,
  defaultOpen = true,
  className,
  ...props
}: CardProps) {
  const hasHeader = Boolean(title || description)
  const canCollapse = collapsible ?? hasHeader
  const containerClassName = cn(
    "overflow-hidden rounded-xl border border-border/70 bg-card/95 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-[#0d1117] dark:shadow-black/30",
    className
  )

  if (hasHeader && canCollapse) {
    return (
      <details
        open={defaultOpen}
        className={cn("group/card", containerClassName)}
        data-collapsible="card"
        {...props}
      >
        <summary
          className="flex cursor-pointer list-none items-center gap-4 border-b border-border/70 px-5 py-4 transition-colors hover:bg-muted/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset dark:border-white/10 [&::-webkit-details-marker]:hidden"
          data-collapsible-trigger="card"
        >
          <div className="min-w-0 flex-1">
            {title ? (
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
            ) : null}
            {description ? (
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="hidden sm:inline">
              <span className="group-open/card:hidden">Expandir</span>
              <span className="hidden group-open/card:inline">Minimizar</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-open/card:rotate-180"
            />
          </span>
        </summary>

        <div className="px-5 py-4">{children}</div>

        {footer ? (
          <div className="border-t border-border/70 px-5 py-4 dark:border-white/10">
            {footer}
          </div>
        ) : null}
      </details>
    )
  }

  return (
    <div
      className={containerClassName}
      {...props}
    >
      {hasHeader && (
        <div className="border-b border-border/70 px-5 py-4 dark:border-white/10">
          {title ? (
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
          ) : null}
          {description ? (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
      )}

      <div className="px-5 py-4">{children}</div>

      {footer ? (
        <div className="border-t border-border/70 px-5 py-4 dark:border-white/10">
          {footer}
        </div>
      ) : null}
    </div>
  )
}
