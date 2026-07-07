import * as React from "react"

import { cn } from "@/lib/utils"

export type StatusTone = "success" | "info" | "warning" | "critical" | "neutral"
export type StatusBadgeAppearance = "status" | "counter"

const statusToneStyles: Record<StatusTone, string> = {
  success: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  info: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  warning: "border-amber-400/20 bg-amber-400/10 text-amber-200",
  critical: "border-red-500/20 bg-red-500/10 text-red-300",
  neutral: "border-white/10 bg-white/[0.06] text-muted-foreground",
}

const counterToneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-500/15 text-emerald-300",
  info: "bg-blue-500/15 text-blue-300",
  warning: "bg-amber-500/15 text-amber-200",
  critical: "bg-red-500/15 text-red-300",
  neutral: "bg-white/[0.06] text-muted-foreground",
}

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone
  appearance?: StatusBadgeAppearance
}

export function StatusBadge({
  tone = "neutral",
  appearance = "status",
  className,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full rounded-full text-xs font-medium",
        appearance === "status"
          ? ["border px-2 py-1 sm:px-2.5", statusToneStyles[tone]]
          : ["px-2 py-0.5 font-semibold", counterToneStyles[tone]],
        className
      )}
      {...props}
    />
  )
}
