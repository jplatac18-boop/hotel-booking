// src/components/public/RoomDetailClient.jsx
import { Link } from 'react-router-dom'
import { MOCK_ROOMS } from '@/lib/mockRooms'
import { useBookingStore } from '@/store/bookingStore'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import Badge from '@components/ui/Badge'

function RoomDetailClient({ roomId }) {
  const room = MOCK_ROOMS.find((r) => r.id === roomId)
  const selectRoom = useBookingStore((state) => state.selectRoom)

  if (!room) {
    return (
      <Card className="p-4">
        <p className="text-sm text-app-muted">
          No se encontró la habitación.
        </p>
      </Card>
    )
  }

  const handleReserveClick = () => {
    selectRoom(room.id)
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">{room.name}</h1>
        <p className="text-sm text-app-muted">
          Detalles y servicios de la habitación seleccionada.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-[2fr,1fr]">
        <Card className="p-4 md:p-5 space-y-4">
          <div className="flex items-center gap-3">
            <Badge variant="success">Disponible</Badge>
            <span className="text-xs text-app-muted">
              Capacidad: {room.capacity} huéspedes
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-app-foreground-soft">
              Esta habitación ofrece un espacio cómodo y funcional para tu
              estancia, con los servicios esenciales para descansar.
            </p>
            <div>
              <p className="text-xs uppercase tracking-wide text-app-muted mb-1">
                Amenities
              </p>
              <p className="text-sm text-app-foreground-soft">
                {room.amenities.join(', ')}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 md:p-5 space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Precio</h2>
            <p className="mt-1 text-sm text-app-muted">
              Por noche, impuestos no incluidos.
            </p>
          </div>

          <p className="text-2xl font-semibold text-app-accent">
            {room.pricePerNight.toLocaleString('es-CO')} COP
            <span className="ml-1 text-sm text-app-muted font-normal">
              / noche
            </span>
          </p>

          <Link to="/checkout">
            <Button
              variant="primary"
              size="md"
              className="w-full mt-2"
              onClick={handleReserveClick}
            >
              Reservar esta habitación
            </Button>
          </Link>
        </Card>
      </section>
    </div>
  )
}

export default RoomDetailClient
