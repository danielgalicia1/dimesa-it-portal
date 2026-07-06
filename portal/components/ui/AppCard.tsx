import * as React from "react"

import { cn } from "@/lib/utils"

interface AppCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  children?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
}

export function AppCard({
  children,
  title,
  description,
  footer,
  className,
  ...props
}: AppCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/70 bg-card/95 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-[#0d1117] dark:shadow-black/30",
        className
      )}
      {...props}
    >
      {(title || description) && (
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
