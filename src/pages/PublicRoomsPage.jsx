// src/pages/PublicRoomsPage.jsx
import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import Badge from '@components/ui/Badge'
import { MOCK_ROOMS } from '@/lib/mockRooms'
import SearchSummary from '@/components/SearchSummary'
import { useBookingStore } from '@/store/bookingStore'
import AmenityIcon from '@components/AmenityIcon'
import RatingStars from '@components/RatingStars'

const GUEST_FILTERS = [2, 4]
const AMENITY_FILTERS = ['WiFi', 'Aire acondicionado', 'Cocina']

function PublicRoomsPage() {
  const search = useBookingStore((s) => s.search)

  const [guestFilter, setGuestFilter] = useState(null)
  const [amenityFilter, setAmenityFilter] = useState(null)

  useEffect(() => {
    if (!search.guests || search.guests <= 1) {
      setGuestFilter(null)
      return
    }

    const match = GUEST_FILTERS.find((g) => g >= search.guests)
    setGuestFilter(match ?? null)
  }, [search.guests])

  const filteredRooms = useMemo(() => {
    return MOCK_ROOMS.filter((room) => {
      if (guestFilter && room.capacity < guestFilter) return false
      if (amenityFilter && !room.amenities?.includes(amenityFilter)) return false
      return true
    })
  }, [guestFilter, amenityFilter])

  const toggleGuestFilter = (value) => {
    setGuestFilter((prev) => (prev === value ? null : value))
  }

  const toggleAmenityFilter = (value) => {
    setAmenityFilter((prev) => (prev === value ? null : value))
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#1f2933] dark:text-slate-50">
          Habitaciones
        </h1>
        <p className="text-sm text-app-muted dark:text-slate-400">
          Explora las habitaciones disponibles y revisa sus detalles.
        </p>
      </header>

      <SearchSummary />

      {/* Filtros rápidos */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-app-muted dark:text-slate-400">
            Filtrar por:
          </span>

          {/* Capacidad mínima */}
          {GUEST_FILTERS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => toggleGuestFilter(g)}
              className={`rounded-full border px-3 py-1 transition text-xs ${
                guestFilter === g
                  ? 'bg-app-accent text-white border-app-accent dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-app-surface text-[#1f2933] border-app-border hover:bg-app-bg dark:bg-slate-900 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {g}+ huéspedes
            </button>
          ))}

          {/* Amenidades */}
          {AMENITY_FILTERS.map((amenity) => (
            <button
              key={amenity}
              type="button"
              onClick={() => toggleAmenityFilter(amenity)}
              className={`rounded-full border px-3 py-1 transition text-xs ${
                amenityFilter === amenity
                  ? 'bg-app-accent text-white border-app-accent dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-app-surface text-[#1f2933] border-app-border hover:bg-app-bg dark:bg-slate-900 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {amenity}
            </button>
          ))}

          {(guestFilter || amenityFilter) && (
            <button
              type="button"
              onClick={() => {
                setGuestFilter(null)
                setAmenityFilter(null)
              }}
              className="ml-2 text-[11px] text-app-muted underline underline-offset-2 dark:text-slate-400"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        <p className="text-xs text-app-muted dark:text-slate-400">
          Mostrando {filteredRooms.length} de {MOCK_ROOMS.length} habitaciones
          disponibles
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRooms.length === 0 ? (
          <Card className="p-4 sm:col-span-2 lg:col-span-3">
            <p className="text-sm text-app-muted dark:text-slate-400">
              No hay habitaciones que coincidan con los filtros seleccionados.
            </p>
          </Card>
        ) : (
          filteredRooms.map((room) => (
            <Card
              key={room.id}
              className="flex flex-col justify-between p-4"
            >
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-[#1f2933] flex items-center gap-2 dark:text-slate-100">
                  {room.name}
                  {room.id === '2' && (
                    <span className="text-[10px] uppercase tracking-wide bg-app-accent/10 text-app-accent px-2 py-0.5 rounded-full dark:bg-amber-400/10 dark:text-amber-300">
                      Más popular
                    </span>
                  )}
                </h2>

                {room.rating != null && (
                  <div className="flex items-center gap-1 text-xs">
                    <RatingStars value={room.rating} />
                    <span className="text-app-muted dark:text-slate-400">
                      {room.rating.toFixed(1)} · {room.reviewsCount} reseñas
                    </span>
                  </div>
                )}

                <p className="text-sm text-app-muted dark:text-slate-400">
                  Capacidad: {room.capacity} personas
                </p>

                <div className="flex flex-wrap gap-1">
                  {room.amenities?.map((a) => (
                    <Badge
                      key={a}
                      className="flex items-center gap-1 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <AmenityIcon
                        name={a}
                        className="h-4 w-4 text-app-muted dark:text-slate-100"
                      />
                      <span className="text-xs text-app-muted dark:text-slate-100">
                        {a}
                      </span>
                    </Badge>
                  ))}
                </div>

                <p className="mt-2 text-base font-medium text-[#1f2933] dark:text-slate-100">
                  {room.pricePerNight.toLocaleString('es-CO')} COP / noche
                </p>
              </div>

              <div className="mt-4">
                <Link to={`/rooms/${room.id}`} className="block">
                  <Button variant="primary" className="w-full h-9 text-sm">
                    Ver detalle
                  </Button>
                </Link>
              </div>
            </Card>
          ))
        )}
      </section>
    </main>
  )
}

export default PublicRoomsPage
