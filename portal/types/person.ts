export interface Person {
  readonly id: string
  readonly employeeNumber: string | null
  readonly fullName: string
  readonly email: string | null
  readonly areaId: string | null
  readonly area: string | null
  readonly locationId: string | null
  readonly location: string | null
  readonly active: boolean
}

export interface PersonCatalogItem {
  readonly id: string
  readonly name: string
}

export interface PersonCatalogs {
  readonly areas: readonly PersonCatalogItem[]
  readonly locations: readonly PersonCatalogItem[]
}
