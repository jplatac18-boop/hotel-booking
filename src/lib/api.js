// src/lib/api.js
import { MOCK_ROOMS } from '@/lib/mockRooms'

const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export async function fetchRooms() {
  await delay(300)
  return MOCK_ROOMS
}

export async function fetchRoomById(id) {
  await delay(300)
  const room = MOCK_ROOMS.find((r) => r.id === id)
  if (!room) {
    throw new Error('Habitación no encontrada')
  }
  return room
}
