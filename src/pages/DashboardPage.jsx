// src/pages/DashboardPage.jsx
import Button from '@components/ui/Button'
import Card from '@components/ui/Card'
import PageHeader from '@components/ui/PageHeader'

function StatCard({ label, value, helper }) {
  return (
    <Card className="p-4 space-y-1">
      <p className="text-[11px] uppercase tracking-wide text-app-muted dark:text-slate-400">
        {label}
      </p>
      <p className="text-2xl font-semibold text-[#1f2933] dark:text-slate-50">
        {value}
      </p>
      {helper && (
        <p className="text-xs text-app-muted dark:text-slate-400">
          {helper}
        </p>
      )}
    </Card>
  )
}

function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Resumen rápido de la operación del hotel."
      />

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Reservas de hoy"
          value="12"
          helper="Incluye check-ins y nuevas reservas"
        />
        <StatCard
          label="Ocupación actual"
          value="78 %"
          helper="Sobre el total de habitaciones"
        />
        <StatCard
          label="Ingresos estimados"
          value="$ 3.250.000"
          helper="Solo reservas confirmadas"
        />
      </section>

      <Card className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#1f2933] dark:text-slate-50">
              Últimas reservas
            </h3>
            <p className="text-xs text-app-muted dark:text-slate-400">
              Vista rápida de movimientos recientes.
            </p>
          </div>
          <Button variant="secondary" className="h-8 px-3 text-xs">
            Ver todas
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default DashboardPage
