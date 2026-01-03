// src/pages/PublicRoomDetailPage.jsx
import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import Badge from '@components/ui/Badge'
import { fetchRoomById } from '@/lib/api'
import { useBookingStore } from '@/store/bookingStore'
import SearchSummary from '@/components/SearchSummary'
import AmenityIcon from '@components/AmenityIcon'
import RatingStars from '@components/RatingStars'
import RoomDetailSkeleton from '@components/RoomDetailSkeleton'

function PublicRoomDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const selectRoom = useBookingStore((s) => s.selectRoom)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const data = await fetchRoomById(id)
        if (!active) return
        setRoom(data)
      } catch (e) {
        if (!active) return
        setError('No se pudo cargar la habitación.')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [id])

  const handleReserve = () => {
    if (!room) return
    selectRoom(room.id)
    navigate('/checkout')
  }

  if (loading) {
    return <RoomDetailSkeleton />
  }

  if (error || !room) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-3">
        <p className="text-sm text-app-danger dark:text-rose-300">
          {error || 'Habitación no encontrada.'}
        </p>
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Volver
        </Button>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <SearchSummary />

      <Card className="p-4 md:p-6 space-y-4">
        <header className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-semibold text-[#1f2933] dark:text-slate-50">
              {room.name}
            </h1>
            <p className="text-sm text-app-muted dark:text-slate-400">
              Capacidad: {room.capacity} huéspedes
            </p>
            {room.rating != null && (
              <div className="mt-1 flex items-center gap-1 text-xs">
                <RatingStars value={room.rating} />
                <span className="text-app-muted dark:text-slate-400">
                  {room.rating.toFixed(1)} · {room.reviewsCount} reseñas
                </span>
              </div>
            )}
          </div>
          <Badge variant="success">Disponible</Badge>
        </header>

        <div className="space-y-2 text-sm">
          <p className="text-app-muted dark:text-slate-400">
            Servicios incluidos:
          </p>
          <div className="flex flex-wrap gap-1">
            {room.amenities?.map((a) => (
              <Badge
                key={a}
                className="flex items-center gap-1 dark:bg-slate-900/80"
              >
                <AmenityIcon name={a} />
                <span>{a}</span>
              </Badge>
            ))}
          </div>
          <p className="mt-3 text-lg font-semibold text-[#1f2933] dark:text-slate-100">
            {room.pricePerNight.toLocaleString('es-CO')} COP / noche
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="primary"
            className="h-10 px-4 text-sm"
            onClick={handleReserve}
          >
            Reservar ahora
          </Button>
          <Button
            variant="secondary"
            className="h-10 px-4 text-sm"
            onClick={() => navigate(-1)}
          >
            Volver
          </Button>
        </div>
      </Card>
    </main>
  )
}

export default PublicRoomDetailPage
