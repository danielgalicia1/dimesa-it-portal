import * as React from "react"

import { cn } from "@/lib/utils"

interface PageTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode
}

export function PageTitle({ children, className, ...props }: PageTitleProps) {
  return (
    <h1
      className={cn(
        "text-3xl font-semibold tracking-tight text-foreground sm:text-4xl",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  )
}
