import * as React from "react"

import { EntitySection, type EntitySectionProps } from "./EntitySection"

export interface EntityDocumentsProps
  extends Omit<EntitySectionProps, "title"> {
  title?: React.ReactNode
}

export function EntityDocuments({
  title = "Documentos",
  ...props
}: EntityDocumentsProps) {
  return <EntitySection title={title} {...props} />
}
