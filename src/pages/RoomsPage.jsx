// src/pages/RoomsPage.jsx
import { useState, useMemo } from 'react'
import PageHeader from '@components/ui/PageHeader'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'
import Input from '@components/ui/Input'
import { useAdminRoomsStore } from '@/store/adminRoomsStore'

function RoomsPage() {
  const rooms = useAdminRoomsStore((s) => s.rooms)
  const addRoom = useAdminRoomsStore((s) => s.addRoom)
  const deleteRoom = useAdminRoomsStore((s) => s.deleteRoom)
  const updateRoom = useAdminRoomsStore((s) => s.updateRoom)

  const [form, setForm] = useState({
    name: '',
    pricePerNight: 0,
    capacity: 1,
    amenities: '',
  })

  const [editingId, setEditingId] = useState(null)
  const [editingValues, setEditingValues] = useState({
    name: '',
    pricePerNight: 0,
    capacity: 1,
    amenities: '',
  })

  const [error, setError] = useState('')

  const [page, setPage] = useState(1)
  const pageSize = 10

  const totalPages = Math.max(1, Math.ceil(rooms.length / pageSize))

  const paginatedRooms = useMemo(() => {
    const start = (page - 1) * pageSize
    const end = start + pageSize
    return rooms.slice(start, end)
  }, [rooms, page])

  const goToPage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return
    setPage(nextPage)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'pricePerNight' || name === 'capacity'
          ? Number(value)
          : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.name) {
      setError('El nombre de la habitación es obligatorio.')
      return
    }

    if (form.pricePerNight <= 0) {
      setError('El precio por noche debe ser mayor que 0.')
      return
    }

    if (form.capacity < 1) {
      setError('La capacidad mínima es 1 huésped.')
      return
    }

    addRoom({
      name: form.name,
      pricePerNight: form.pricePerNight,
      capacity: form.capacity,
      amenities: form.amenities
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
    })

    setForm({
      name: '',
      pricePerNight: 0,
      capacity: 1,
      amenities: '',
    })
  }

  const startEdit = (room) => {
    setEditingId(room.id)
    setEditingValues({
      name: room.name,
      pricePerNight: room.pricePerNight,
      capacity: room.capacity,
      amenities: room.amenities?.join(', ') ?? '',
    })
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditingValues((prev) => ({
      ...prev,
      [name]:
        name === 'pricePerNight' || name === 'capacity'
          ? Number(value)
          : value,
    }))
  }

  const saveEdit = () => {
    if (!editingId) return

    if (!editingValues.name) {
      setError('El nombre de la habitación es obligatorio.')
      return
    }

    if (editingValues.pricePerNight <= 0) {
      setError('El precio por noche debe ser mayor que 0.')
      return
    }

    if (editingValues.capacity < 1) {
      setError('La capacidad mínima es 1 huésped.')
      return
    }

    updateRoom(editingId, {
      name: editingValues.name,
      pricePerNight: editingValues.pricePerNight,
      capacity: editingValues.capacity,
      amenities: editingValues.amenities
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
    })
    setEditingId(null)
    setError('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setError('')
  }

  const handleDeleteRoom = (id) => {
    deleteRoom(id)
    const newTotalPages = Math.max(1, Math.ceil((rooms.length - 1) / pageSize))
    if (page > newTotalPages) {
      setPage(newTotalPages)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Habitaciones"
        description="Configuración de habitaciones."
      />

      {/* Crear habitación */}
      <Card className="space-y-3 p-4">
        <h3 className="text-sm font-semibold text-[#1f2933] dark:text-slate-100">
          Nueva habitación
        </h3>

        {error && !editingId && (
          <p className="text-xs text-app-danger bg-red-100/60 border border-app-danger/40 rounded-md px-3 py-2 dark:bg-red-900/30">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 md:grid-cols-4 items-end"
        >
          <div>
            <label className="block text-xs text-app-muted mb-1 dark:text-slate-400">
              Nombre
            </label>
            <Input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ej. Habitación deluxe"
            />
          </div>

          <div>
            <label className="block text-xs text-app-muted mb-1 dark:text-slate-400">
              Precio/noche
            </label>
            <Input
              type="number"
              name="pricePerNight"
              min={0}
              value={form.pricePerNight}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-app-muted mb-1 dark:text-slate-400">
              Capacidad
            </label>
            <Input
              type="number"
              name="capacity"
              min={1}
              value={form.capacity}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs text-app-muted mb-1 dark:text-slate-400">
              Amenities (separadas por coma)
            </label>
            <Input
              type="text"
              name="amenities"
              value={form.amenities}
              onChange={handleChange}
              placeholder="WiFi, TV, Aire acondicionado"
            />
          </div>

          <div className="md:col-span-4 flex justify-end">
            <Button type="submit" variant="primary" className="h-9 px-4 text-xs">
              Guardar habitación
            </Button>
          </div>
        </form>
      </Card>

      {/* Listado de habitaciones con edición inline */}
      <Card className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#1f2933] dark:text-slate-100">
            Listado de habitaciones
          </h3>
          {rooms.length > 0 && (
            <span className="text-[11px] text-app-muted dark:text-slate-400">
              {rooms.length} registro(s) · Página {page} de {totalPages}
            </span>
          )}
        </div>

        {error && editingId && (
          <p className="text-xs text-app-danger bg-red-100/60 border border-app-danger/40 rounded-md px-3 py-2 dark:bg-red-900/30">
            {error}
          </p>
        )}

        <div className="overflow-x-auto">
          <div className="max-h-[420px] overflow-y-auto rounded-lg border border-app-border/60 dark:border-slate-800">
            <table className="min-w-full text-sm">
              <thead className="text-xs text-app-muted bg-app-surface sticky top-0 z-10 dark:bg-slate-900 dark:text-slate-400">
                <tr className="border-b border-app-border dark:border-slate-800">
                  <th className="py-2 pr-3 text-left">Nombre</th>
                  <th className="py-2 px-3 text-left">Precio/noche</th>
                  <th className="py-2 px-3 text-left">Capacidad</th>
                  <th className="py-2 px-3 text-left">Amenities</th>
                  <th className="py-2 pl-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rooms.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 text-center text-xs text-app-muted dark:text-slate-400"
                    >
                      No hay habitaciones registradas aún. Crea una nueva desde el
                      formulario superior.
                    </td>
                  </tr>
                ) : (
                  paginatedRooms.map((room, index) => {
                    const isEditing = room.id === editingId
                    const isEven = index % 2 === 0

                    return (
                      <tr
                        key={room.id}
                        className={`border-b border-app-border last:border-b-0 transition-colors ${
                          isEven ? 'bg-app-surface/40' : 'bg-white'
                        } hover:bg-app-bg dark:border-slate-800 dark:hover:bg-slate-900/60 dark:bg-slate-900/40`}
                      >
                        <td className="py-2 pr-3 text-[#1f2933] dark:text-slate-100">
                          {isEditing ? (
                            <Input
                              type="text"
                              name="name"
                              value={editingValues.name}
                              onChange={handleEditChange}
                              className="text-xs"
                            />
                          ) : (
                            room.name
                          )}
                        </td>
                        <td className="py-2 px-3 text-[#1f2933] dark:text-slate-100">
                          {isEditing ? (
                            <Input
                              type="number"
                              name="pricePerNight"
                              min={0}
                              value={editingValues.pricePerNight}
                              onChange={handleEditChange}
                              className="text-xs"
                            />
                          ) : (
                            `${room.pricePerNight.toLocaleString('es-CO')} COP`
                          )}
                        </td>
                        <td className="py-2 px-3 text-[#1f2933] dark:text-slate-100">
                          {isEditing ? (
                            <Input
                              type="number"
                              name="capacity"
                              min={1}
                              value={editingValues.capacity}
                              onChange={handleEditChange}
                              className="text-xs"
                            />
                          ) : (
                            room.capacity
                          )}
                        </td>
                        <td className="py-2 px-3 text-[#1f2933] dark:text-slate-100">
                          {isEditing ? (
                            <Input
                              type="text"
                              name="amenities"
                              value={editingValues.amenities}
                              onChange={handleEditChange}
                              className="text-xs"
                            />
                          ) : (
                            room.amenities?.join(', ') || '-'
                          )}
                        </td>
                        <td className="py-2 pl-3 text-right">
                          {isEditing ? (
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="secondary"
                                className="h-8 px-3 text-xs"
                                onClick={saveEdit}
                              >
                                Guardar
                              </Button>
                              <Button
                                variant="ghost"
                                className="h-8 px-3 text-xs"
                                onClick={cancelEdit}
                              >
                                Cancelar
                              </Button>
                            </div>
                          ) : (
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                className="h-8 px-2 text-xs"
                                onClick={() => startEdit(room)}
                              >
                                Editar
                              </Button>
                              <Button
                                variant="ghost"
                                className="h-8 px-2 text-xs text-app-danger hover:opacity-80"
                                onClick={() => handleDeleteRoom(room.id)}
                              >
                                Eliminar
                              </Button>
                            </div>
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

        {rooms.length > 0 && (
          <div className="flex items-center justify-between pt-2 text-[11px] text-app-muted dark:text-slate-400">
            <span>
              Mostrando {(page - 1) * pageSize + 1}-
              {Math.min(page * pageSize, rooms.length)} de {rooms.length}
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

export default RoomsPage
