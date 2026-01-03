// src/store/adminRoomsStore.js (asumiendo esta ruta)
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MOCK_ROOMS } from '@/lib/mockRooms'

export const useAdminRoomsStore = create(
  persist(
    (set) => ({
      rooms: MOCK_ROOMS,

      addRoom: (room) =>
        set((state) => ({
          rooms: [
            ...state.rooms,
            {
              id: String(state.rooms.length + 1),
              ...room,
            },
          ],
        })),

      updateRoom: (id, updates) =>
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === id ? { ...room, ...updates } : room
          ),
        })),

      deleteRoom: (id) =>
        set((state) => ({
          rooms: state.rooms.filter((room) => room.id !== id),
        })),
    }),
    {
      name: 'admin-rooms',
    }
  )
)
