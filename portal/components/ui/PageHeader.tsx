import * as React from "react"

import { cn } from "@/lib/utils"

import { PageTitle } from "./PageTitle"

export interface PageHeaderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  eyebrow?: React.ReactNode
  actions?: React.ReactNode
  descriptionClassName?: string
}

export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  className,
  descriptionClassName,
  ...props
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        actions && "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
      {...props}
    >
      <div>
        {eyebrow ? (
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-400">
            {eyebrow}
          </div>
        ) : null}
        <PageTitle>{title}</PageTitle>
        {description ? (
          <p
            className={cn(
              "mt-2 text-base text-muted-foreground sm:text-lg",
              descriptionClassName
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </header>
  )
}
