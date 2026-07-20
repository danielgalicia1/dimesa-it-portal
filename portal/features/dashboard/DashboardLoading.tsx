import { AppLayout } from "@/components/layout/AppLayout"
import { Card } from "@/components/ui/Card"
import { LoadingState } from "@/components/ui/LoadingState"
import { PageHeader } from "@/components/ui/PageHeader"

export function DashboardLoading() {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <PageHeader
          className="mb-9"
          title="Panel de control"
          description="Preparando el resumen operativo del Departamento de TI."
        />
        <Card>
          <LoadingState label="Consultando la operación actual..." />
        </Card>
      </div>
    </AppLayout>
  )
}
