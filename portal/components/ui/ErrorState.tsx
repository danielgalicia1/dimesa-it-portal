import * as React from "react"
import { CircleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ErrorStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode
  description: React.ReactNode
  action?: React.ReactNode
}

export function ErrorState({
  title = "No fue posible cargar la información",
  description,
  action,
  className,
  ...props
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-red-500/20 bg-red-500/5 px-5 py-4 text-red-200",
        className
      )}
      role="alert"
      {...props}
    >
      <div className="flex items-start gap-3">
        <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-red-100/80">{description}</p>
          {action ? <div className="mt-4">{action}</div> : null}
        </div>
      </div>
    </div>
  )
}
