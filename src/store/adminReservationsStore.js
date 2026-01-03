// src/store/adminReservationsStore.js (asumiendo esta ruta)
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MOCK_RESERVATIONS } from '@/lib/mockReservations'

export const useAdminReservationsStore = create(
  persist(
    (set) => ({
      reservations: MOCK_RESERVATIONS,

      cancelReservation: (id) =>
        set((state) => ({
          reservations: state.reservations.map((res) =>
            res.id === id ? { ...res, status: 'cancelada' } : res
          ),
        })),

      addReservation: (newReservation) =>
        set((state) => ({
          reservations: [
            ...state.reservations,
            {
              id: `r${state.reservations.length + 1}`,
              status: 'confirmada',
              ...newReservation,
            },
          ],
        })),
    }),
    {
      name: 'admin-reservations', // clave en localStorage
    }
  )
)
