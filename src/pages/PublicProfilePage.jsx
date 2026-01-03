// src/pages/PublicProfilePage.jsx
import { Link } from 'react-router-dom'
import { MOCK_ROOMS } from '@/lib/mockRooms'
import { useBookingStore } from '@/store/bookingStore'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import Badge from '@components/ui/Badge'
import { useToastStore } from '@/store/toastStore'
import RatingStars from '@components/RatingStars'

function PublicProfilePage() {
  const { reservations, cancelReservation } = useBookingStore()
  const showToast = useToastStore((s) => s.showToast)

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <section className="space-y-1">
        <h1 className="text-3xl font-semibold text-[#1f2933] dark:text-slate-50">
          Perfil
        </h1>
        <p className="text-sm text-app-muted dark:text-slate-400">
          Consulta y gestiona tus reservas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#1f2933] dark:text-slate-50">
          Tus reservas
        </h2>

        {reservations.length === 0 ? (
          <Card className="p-6 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-app-bg text-app-muted dark:bg-slate-900 dark:text-slate-300">
              <span className="text-2xl" aria-hidden="true">
                🛏️
              </span>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#1f2933] dark:text-slate-100">
                Aún no tienes reservas.
              </p>
              <p className="text-sm text-app-muted dark:text-slate-400">
                Cuando completes una reserva, aparecerá aquí para que puedas
                consultarla o cancelarla.
              </p>
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="mt-1"
                asChild
              >
                <Link to="/rooms">Buscar habitaciones</Link>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reservations.map((res) => {
              const room = MOCK_ROOMS.find((r) => r.id === res.roomId)

              const badgeVariant =
                res.status === 'confirmada'
                  ? 'success'
                  : res.status === 'cancelada'
                  ? 'danger'
                  : 'warning'

              const badgeLabel =
                res.status === 'confirmada'
                  ? 'Confirmada'
                  : res.status === 'cancelada'
                  ? 'Cancelada'
                  : 'Pendiente'

              const isCanceled = res.status === 'cancelada'

              return (
                <Card
                  key={res.id}
                  className={`p-4 flex flex-col justify-between border ${
                    isCanceled
                      ? 'border-app-border/60 bg-app-bg/60 dark:border-slate-800 dark:bg-slate-900/40'
                      : 'border-app-border bg-app-surface dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-base font-semibold ${
                          isCanceled
                            ? 'text-app-muted dark:text-slate-500'
                            : 'text-[#1f2933] dark:text-slate-100'
                        }`}
                      >
                        {room?.name ?? `Habitación ${res.roomId}`}
                      </h3>
                      <Badge variant={badgeVariant}>{badgeLabel}</Badge>
                    </div>

                    {room && room.rating != null && (
                      <div className="flex items-center gap-1 text-xs">
                        <RatingStars value={room.rating} size={12} />
                        <span className="text-app-muted dark:text-slate-400">
                          {room.rating.toFixed(1)} · {room.reviewsCount} reseñas
                        </span>
                      </div>
                    )}

                    {room && (
                      <p className="text-xs text-app-muted dark:text-slate-400">
                        {room.pricePerNight.toLocaleString('es-CO')} COP / noche ·
                        Capacidad {room.capacity} huéspedes
                      </p>
                    )}

                    <p
                      className={`text-sm ${
                        isCanceled
                          ? 'text-app-muted line-through dark:text-slate-500'
                          : 'text-app-muted dark:text-slate-400'
                      }`}
                    >
                      {res.checkIn} → {res.checkOut} · {res.guests} huéspedes
                    </p>

                    {isCanceled && (
                      <p className="text-xs text-app-muted dark:text-slate-400">
                        Esta reserva fue cancelada. Puedes crear una nueva cuando
                        quieras.
                      </p>
                    )}
                  </div>

                  {res.status === 'confirmada' && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="mt-3 w-full"
                      onClick={() => {
                        cancelReservation(res.id)
                        showToast('Reserva cancelada.', 'success')
                      }}
                    >
                      Cancelar reserva
                    </Button>
                  )}
                </Card>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

export default PublicProfilePage
