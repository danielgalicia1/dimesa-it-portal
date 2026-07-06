import * as React from "react"

import { cn } from "@/lib/utils"

interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode
}

export function SectionTitle({ children, className, ...props }: SectionTitleProps) {
  return (
    <h2
      className={cn(
        "text-xl font-semibold tracking-tight text-foreground sm:text-2xl",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  )
}
