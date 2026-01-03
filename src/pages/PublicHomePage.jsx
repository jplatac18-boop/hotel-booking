// src/pages/PublicHomePage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '@components/ui/Card'
import Input from '@components/ui/Input'
import Button from '@components/ui/Button'
import { useBookingStore } from '@/store/bookingStore'

function PublicHomePage() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)

  const setSearch = useBookingStore((state) => state.setSearch)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!checkIn || !checkOut || guests < 1) return
    if (new Date(checkOut) <= new Date(checkIn)) return

    setSearch({ checkIn, checkOut, guests })
    navigate('/rooms')
  }

  const handleDateChange = (setter) => (e) => {
    setter(e.target.value)
  }

  const handleGuestsChange = (e) => {
    setGuests(Number(e.target.value))
  }

  const isDisabled =
    !checkIn ||
    !checkOut ||
    guests < 1 ||
    (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn))

  const testimonials = [
    {
      name: 'Ana P.',
      text: 'La demo es perfecta para ver el flujo completo de reserva sin datos reales.',
    },
    {
      name: 'Carlos G.',
      text: 'El panel admin es claro y fácil de usar, ideal para practicar gestión de reservas.',
    },
    {
      name: 'María L.',
      text: 'Las tarjetas de habitaciones y el detalle con amenities se sienten muy reales.',
    },
  ]

  return (
    <main className="py-10">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Hero visual */}
        <section className="relative overflow-hidden rounded-2xl bg-[#020617] text-white dark:bg-slate-950">
          <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_top,_#0f172a_0,_transparent_55%),radial-gradient(circle_at_bottom,_#1e293b_0,_transparent_55%)]" />
          <div className="relative grid gap-6 p-6 md:grid-cols-[1.4fr,1fr] md:p-8">
            <div className="space-y-3 md:space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">
                DEMO FRONTEND
              </p>
              <h1 className="text-2xl font-semibold leading-tight md:text-3xl text-white">
                Encuentra tu próxima estancia sin salir de esta demo.
              </h1>
              <p className="text-sm md:text-base text-slate-100">
                Explora habitaciones, simula reservas y gestiona todo desde un panel
                de administración construido en React + Zustand.
              </p>
            </div>

            {/* Formulario dentro del hero */}
            <Card className="relative z-10 w-full max-w-md bg-white shadow-lg shadow-black/20 dark:bg-slate-900">
              <form
                onSubmit={handleSubmit}
                className="grid gap-4 md:grid-cols-[repeat(4,minmax(0,1fr))] md:items-end p-4"
              >
                <label className="text-sm space-y-1 md:col-span-2">
                  <span className="text-app-muted dark:text-slate-300">
                    Fecha entrada
                  </span>
                  <Input
                    type="date"
                    value={checkIn}
                    onChange={handleDateChange(setCheckIn)}
                  />
                </label>

                <label className="text-sm space-y-1 md:col-span-2">
                  <span className="text-app-muted dark:text-slate-300">
                    Fecha salida
                  </span>
                  <Input
                    type="date"
                    value={checkOut}
                    onChange={handleDateChange(setCheckOut)}
                  />
                </label>

                <label className="text-sm space-y-1 md:col-span-2">
                  <span className="text-app-muted dark:text-slate-300">
                    Huéspedes
                  </span>
                  <Input
                    type="number"
                    min={1}
                    value={guests}
                    onChange={handleGuestsChange}
                  />
                </label>

                <div className="md:col-span-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="w-full mt-2 md:mt-[22px]"
                    disabled={isDisabled}
                  >
                    Buscar habitaciones
                  </Button>
                </div>
              </form>
              <p className="px-4 pb-3 text-[11px] text-app-muted dark:text-slate-400">
                Este flujo es solo de demostración: no se realiza ningún pago real.
              </p>
            </Card>
          </div>
        </section>

        {/* Testimonios ficticios */}
        <section className="space-y-4 px-1">
          <h2 className="text-xl font-semibold text-[#1f2933] dark:text-slate-50">
            Lo que dicen nuestros huéspedes
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card
                key={t.name}
                className="p-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-200 dark:bg-slate-900"
              >
                <p className="text-sm text-app-muted mb-3 dark:text-slate-300">
                  “{t.text}”
                </p>
                <p className="text-xs font-semibold text-[#1f2933] dark:text-slate-100">
                  {t.name}
                </p>
                <p className="text-[11px] text-app-muted dark:text-slate-400">
                  Reserva simulada
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default PublicHomePage
