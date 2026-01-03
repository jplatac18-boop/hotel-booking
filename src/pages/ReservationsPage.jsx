// src/pages/ReservationsPage.jsx
import { useMemo, useState } from 'react'
import PageHeader from '@components/ui/PageHeader'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import Input from '@components/ui/Input'
import Badge from '@components/ui/Badge'
import { MOCK_ROOMS } from '@/lib/mockRooms'
import { useAdminReservationsStore } from '@/store/adminReservationsStore'

function ReservationsPage() {
  const reservations = useAdminReservationsStore((s) => s.reservations)
  const cancelReservation = useAdminReservationsStore((s) => s.cancelReservation)
  const addReservation = useAdminReservationsStore((s) => s.addReservation)

  const [form, setForm] = useState({
    guestName: '',
    roomId: MOCK_ROOMS[0]?.id ?? '1',
    checkIn: '',
    checkOut: '',
    guests: 1,
  })

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [error, setError] = useState('')

  // paginación en cliente
  const [page, setPage] = useState(1)
  const pageSize = 10

  const getRoomName = (roomId) =>
    MOCK_ROOMS.find((r) => r.id === roomId)?.name ?? `Hab. ${roomId}`

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'guests' ? Number(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.guestName || !form.checkIn || !form.checkOut) {
      setError('Completa nombre y fechas.')
      return
    }

    if (form.checkOut <= form.checkIn) {
      setError('La fecha de salida debe ser posterior a la de entrada.')
      return
    }

    if (form.guests < 1) {
      setError('Debe haber al menos 1 huésped.')
      return
    }

    addReservation(form)
    setForm((prev) => ({
      ...prev,
      guestName: '',
      checkIn: '',
      checkOut: '',
      guests: 1,
    }))
    // opcional: saltar a última página cuando agregas
    // setPage(totalPages)
  }

  const filteredReservations = useMemo(() => {
    return reservations.filter((res) => {
      const matchesSearch =
        res.guestName.toLowerCase().includes(search.toLowerCase()) ||
        getRoomName(res.roomId).toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === 'all' ? true : res.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [reservations, search, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredReservations.length / pageSize))

  const paginatedReservations = useMemo(() => {
    const start = (page - 1) * pageSize
    const end = start + pageSize
    return filteredReservations.slice(start, end)
  }, [filteredReservations, page])

  const goToPage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return
    setPage(nextPage)
  }

  const handleCancelReservation = (id) => {
    cancelReservation(id)
    const newTotal = Math.max(
      1,
      Math.ceil((filteredReservations.length - 1) / pageSize),
    )
    if (page > newTotal) {
      setPage(newTotal)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Reservas"
        description="Gestión de reservas del hotel."
      />

      {/* Formulario nueva reserva */}
      <Card className="space-y-3 p-4">
        <h3 className="text-sm font-semibold text-[#1f2933] dark:text-slate-100">
          Nueva reserva
        </h3>

        {error && (
          <p className="text-xs text-app-danger bg-red-100/60 border border-app-danger/40 rounded-md px-3 py-2 dark:bg-red-900/30">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 md:grid-cols-5 items-end"
        >
          <div className="md:col-span-2">
            <label className="block text-xs text-app-muted mb-1">
              Huésped
            </label>
            <Input
              type="text"
              name="guestName"
              value={form.guestName}
              onChange={handleChange}
              placeholder="Nombre del huésped"
            />
          </div>

          <div>
            <label className="block text-xs text-app-muted mb-1">
              Habitación
            </label>
            <select
              name="roomId"
              value={form.roomId}
              onChange={handleChange}
              className="w-full rounded-lg bg-app-surface border border-app-border px-3 py-2 text-sm text-[#1f2933] outline-none focus:border-app-accent focus:ring-2 focus:ring-app-accent/30 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
            >
              {MOCK_ROOMS.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-app-muted mb-1">
              Check-in
            </label>
            <Input
              type="date"
              name="checkIn"
              value={form.checkIn}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-app-muted mb-1">
              Check-out
            </label>
            <Input
              type="date"
              name="checkOut"
              value={form.checkOut}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-app-muted mb-1">
              Huéspedes
            </label>
            <Input
              type="number"
              name="guests"
              min={1}
              value={form.guests}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-5 flex justify-end">
            <Button type="submit" variant="primary" className="h-9 px-4 text-xs">
              Guardar reserva
            </Button>
          </div>
        </form>
      </Card>

      {/* Tabla de reservas */}
      <Card className="space-y-3 p-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold text-[#1f2933] dark:text-slate-100">
              Listado de reservas
            </h3>
            {filteredReservations.length > 0 && (
              <span className="text-[11px] text-app-muted dark:text-slate-400">
                {filteredReservations.length} registro(s) · Página {page} de{' '}
                {totalPages}
              </span>
            )}
          </div>

          {/* Controles de búsqueda y filtro */}
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
            <Input
              type="text"
              placeholder="Buscar por huésped o habitación"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              className="w-full md:w-56 text-xs"
            />
            <div className="flex items-center gap-2 text-xs">
              <span className="text-app-muted">Estado:</span>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value)
                  setPage(1)
                }}
                className="rounded-lg bg-app-surface border border-app-border px-2 py-1 text-xs text-[#1f2933] outline-none focus:border-app-accent focus:ring-2 focus:ring-app-accent/30 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
              >
                <option value="all">Todos</option>
                <option value="confirmada">Confirmadas</option>
                <option value="pendiente">Pendientes</option>
                <option value="cancelada">Canceladas</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="max-h-[420px] overflow-y-auto rounded-lg border border-app-border/60 dark:border-slate-800">
            <table className="min-w-full text-sm">
              <thead className="text-xs text-app-muted bg-app-surface sticky top-0 z-10 dark:bg-slate-900">
                <tr className="border-b border-app-border dark:border-slate-800">
                  <th className="py-2 pr-3 text-left">Huésped</th>
                  <th className="py-2 px-3 text-left">Habitación</th>
                  <th className="py-2 px-3 text-left">Fechas</th>
                  <th className="py-2 px-3 text-left">Huéspedes</th>
                  <th className="py-2 px-3 text-left">Estado</th>
                  <th className="py-2 pl-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 text-center text-xs text-app-muted dark:text-slate-400"
                    >
                      No hay reservas que coincidan con los filtros actuales.
                    </td>
                  </tr>
                ) : (
                  paginatedReservations.map((res, index) => {
                    const badgeVariant =
                      res.status === 'confirmada'
                        ? 'success'
                        : res.status === 'pendiente'
                        ? 'warning'
                        : 'danger'

                    const badgeLabel =
                      res.status === 'confirmada'
                        ? 'Confirmada'
                        : res.status === 'pendiente'
                        ? 'Pendiente'
                        : 'Cancelada'

                    const isEven = index % 2 === 0

                    return (
                      <tr
                        key={res.id}
                        className={`border-b border-app-border last:border-b-0 transition-colors ${
                          isEven ? 'bg-app-surface/40' : 'bg-white'
                        } hover:bg-app-bg dark:border-slate-800 dark:hover:bg-slate-900/60 dark:bg-slate-900/40`}
                      >
                        <td className="py-2 pr-3">{res.guestName}</td>
                        <td className="py-2 px-3">{getRoomName(res.roomId)}</td>
                        <td className="py-2 px-3">
                          {res.checkIn} → {res.checkOut}
                        </td>
                        <td className="py-2 px-3">{res.guests}</td>
                        <td className="py-2 px-3">
                          <Badge variant={badgeVariant}>{badgeLabel}</Badge>
                        </td>
                        <td className="py-2 pl-3 text-right">
                          {res.status !== 'cancelada' && (
                            <Button
                              variant="ghost"
                              className="h-8 px-2 text-xs text-app-danger hover:opacity-80"
                              onClick={() => handleCancelReservation(res.id)}
                            >
                              Cancelar
                            </Button>
                          )}
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {filteredReservations.length > 0 && (
          <div className="flex items-center justify-between pt-2 text-[11px] text-app-muted dark:text-slate-400">
            <span>
              Mostrando {(page - 1) * pageSize + 1}-
              {Math.min(page * pageSize, filteredReservations.length)} de{' '}
              {filteredReservations.length}
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-[11px]"
                disabled={page === 1}
                onClick={() => goToPage(page - 1)}
              >
                Anterior
              </Button>
              <span>
                Página {page} / {totalPages}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-[11px]"
                disabled={page === totalPages}
                onClick={() => goToPage(page + 1)}
              >
                Siguiente
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default ReservationsPage
