// src/store/bookingStore.js
import { create } from 'zustand'

export const useBookingStore = create((set, get) => ({
  search: {
    checkIn: '',
    checkOut: '',
    guests: 1,
  },
  selectedRoomId: null,
  reservations: [],

  setSearch: (search) => set({ search }),

  // seleccionar habitación desde el detalle
  selectRoom: (roomId) => set({ selectedRoomId: roomId }),

  addReservation: () => {
    const { selectedRoomId, search, reservations } = get()

    // log de depuración
    console.log('addReservation called', {
      selectedRoomId,
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      guests: search.guests,
      existingReservations: reservations.length,
    })

    if (!selectedRoomId || !search.checkIn || !search.checkOut) return

    const newReservation = {
      id: String(reservations.length + 1),
      roomId: selectedRoomId,
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      guests: search.guests,
      status: 'confirmada',
    }

    set({ reservations: [...reservations, newReservation] })
  },

  cancelReservation: (id) =>
    set({
      reservations: get().reservations.map((r) =>
        r.id === id ? { ...r, status: 'cancelada' } : r
      ),
    }),
}))
