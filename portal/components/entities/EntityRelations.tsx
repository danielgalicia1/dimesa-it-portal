import * as React from "react"

import { EntitySection, type EntitySectionProps } from "./EntitySection"

export interface EntityRelationsProps
  extends Omit<EntitySectionProps, "title"> {
  title?: React.ReactNode
}

export function EntityRelations({
  title = "Relaciones",
  ...props
}: EntityRelationsProps) {
  return <EntitySection title={title} {...props} />
}
