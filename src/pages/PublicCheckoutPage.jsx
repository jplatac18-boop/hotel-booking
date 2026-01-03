// src/pages/PublicCheckoutPage.jsx
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import { useBookingStore } from '@/store/bookingStore'
import { MOCK_ROOMS } from '@/lib/mockRooms'
import { useToastStore } from '@/store/toastStore'

function PublicCheckoutPage() {
  const navigate = useNavigate()
  const { selectedRoomId, search, addReservation } = useBookingStore()
  const room = MOCK_ROOMS.find((r) => r.id === selectedRoomId)
  const showToast = useToastStore((s) => s.showToast)

  const hasValidDates = !!(search.checkIn && search.checkOut)

  const { nights, total } = useMemo(() => {
    if (!search.checkIn || !search.checkOut) {
      return { nights: null, total: null }
    }

    const start = new Date(search.checkIn)
    const end = new Date(search.checkOut)
    const diffMs = end.getTime() - start.getTime()
    const nightsCalc =
      diffMs > 0 ? Math.ceil(diffMs / (1000 * 60 * 60 * 24)) : 0

    return {
      nights: nightsCalc,
      total:
        nightsCalc > 0 ? nightsCalc * (room?.pricePerNight ?? 0) : null,
    }
  }, [search.checkIn, search.checkOut, room?.pricePerNight])

  if (!room) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-4">
        <h1 className="text-2xl font-semibold text-[#1f2933] dark:text-slate-50">
          Checkout
        </h1>
        <p className="text-app-muted dark:text-slate-400">
          No hay ninguna habitación seleccionada.
        </p>
      </main>
    )
  }

  const handleConfirm = () => {
    if (!hasValidDates) return
    addReservation()

    showToast('Reserva creada.', 'success', {
      label: 'Ver mis reservas',
      onClick: () => navigate('/profile'),
    })
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <header className="space-y-3">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold text-[#1f2933] dark:text-slate-50">
            Checkout
          </h1>
          <p className="text-sm text-app-muted dark:text-slate-400">
            Revisa los detalles y confirma tu reserva.
          </p>
          <p className="text-xs text-app-muted dark:text-slate-500">
            Este flujo es solo de demostración, no se realiza ningún pago real.
          </p>
        </div>

        {/* Timeline de pasos */}
        <ol className="flex items-center gap-4 text-xs text-app-muted dark:text-slate-400">
          <li className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-app-accent text-[10px] font-semibold text-white dark:bg-amber-400 dark:text-slate-950">
              1
            </span>
            <span>Fechas</span>
          </li>
          <span className="h-px w-8 bg-app-border dark:bg-slate-700" />
          <li className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-app-accent text-[10px] font-semibold text-white dark:bg-amber-400 dark:text-slate-950">
              2
            </span>
            <span>Habitación</span>
          </li>
          <span className="h-px w-8 bg-app-border dark:bg-slate-700" />
          <li className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-app-accent/10 text-[10px] font-semibold text-app-accent dark:bg-amber-400/10 dark:text-amber-300">
              3
            </span>
            <span>Confirmación</span>
          </li>
        </ol>
      </header>

      <section className="grid gap-4 md:grid-cols-[2fr,1fr]">
        <Card className="p-4 md:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#1f2933] dark:text-slate-50">
                Detalles de la estancia
              </h2>
              <p className="text-xs text-app-muted dark:text-slate-400">
                Información básica de tu reserva.
              </p>
            </div>
            <span className="text-xs rounded-full bg-app-bg px-3 py-1 text-app-muted dark:bg-slate-900 dark:text-slate-300">
              {room.capacity} huéspedes máx.
            </span>
          </div>

          <dl className="grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-app-muted dark:text-slate-400">Habitación</dt>
              <dd className="font-medium text-right text-[#1f2933] dark:text-slate-100">
                {room.name}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-app-muted dark:text-slate-400">Check-in</dt>
              <dd className="font-medium text-right text-[#1f2933] dark:text-slate-100">
                {search.checkIn || 'No seleccionado'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-app-muted dark:text-slate-400">Check-out</dt>
              <dd className="font-medium text-right text-[#1f2933] dark:text-slate-100">
                {search.checkOut || 'No seleccionado'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-app-muted dark:text-slate-400">Huéspedes</dt>
              <dd className="font-medium text-right text-[#1f2933] dark:text-slate-100">
                {search.guests}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-app-muted dark:text-slate-400">Noches</dt>
              <dd className="font-medium text-right text-[#1f2933] dark:text-slate-100">
                {nights != null && nights > 0 ? nights : '—'}
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="p-4 md:p-5 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-[#1f2933] dark:text-slate-50">
              Resumen de pago
            </h2>
            <p className="text-xs text-app-muted dark:text-slate-400">
              Monto estimado según fechas seleccionadas.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-app-muted dark:text-slate-400">
                Precio por noche
              </span>
              <span className="font-medium text-[#1f2933] dark:text-slate-100">
                {room.pricePerNight.toLocaleString('es-CO')} COP
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-app-muted dark:text-slate-400">
                Noches
              </span>
              <span className="font-medium text-[#1f2933] dark:text-slate-100">
                {nights != null && nights > 0 ? nights : '—'}
              </span>
            </div>
            <div className="h-px bg-app-border my-2 dark:bg-slate-700" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1f2933] dark:text-slate-50">
                Total estimado
              </span>
              <span className="text-base font-semibold text-app-accent dark:text-amber-300">
                {total != null && total > 0
                  ? `${total.toLocaleString('es-CO')} COP`
                  : '—'}
              </span>
            </div>
          </div>

          {!hasValidDates && (
            <p className="text-xs text-app-danger dark:text-rose-300">
              Selecciona fechas desde la página de inicio antes de confirmar la
              reserva.
            </p>
          )}

          <Button
            type="button"
            variant="primary"
            size="md"
            className="w-full mt-2"
            onClick={handleConfirm}
            disabled={!hasValidDates}
          >
            Confirmar reserva
          </Button>
        </Card>
      </section>
    </main>
  )
}

export default PublicCheckoutPage
