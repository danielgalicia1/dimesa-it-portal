import Link from "next/link"

import { AppLayout } from "@/components/layout/AppLayout"
import { PageHeader } from "@/components/ui/PageHeader"
import type { Person, PersonCatalogs } from "@/types/person"

import { UserForm } from "./UserForm"

interface UserFormPageProps {
  user?: Person
  catalogs: PersonCatalogs
}

export function UserFormPage({ user, catalogs }: UserFormPageProps) {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-sm text-muted-foreground" aria-label="Ruta de navegación">
          <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/users" className="transition-colors hover:text-foreground">Usuarios</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-foreground" aria-current="page">{user ? "Editar" : "Nuevo"}</span>
        </nav>

        <PageHeader
          className="my-6"
          title={user ? `Editar ${user.fullName}` : "Nuevo usuario"}
          description={user
            ? "Actualiza los datos operativos del usuario asignable."
            : "Registra una persona para poder asignarle Activos TI."}
        />
        <UserForm user={user} catalogs={catalogs} />
      </div>
    </AppLayout>
  )
}
