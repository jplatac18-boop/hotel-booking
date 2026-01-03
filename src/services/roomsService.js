// src/services/roomsService.js
import { useAdminRoomsStore } from '@/store/adminRoomsStore'

const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export async function listRooms() {
  await delay(150)
  const state = useAdminRoomsStore.getState()
  return state.rooms
}

export async function createRoom(payload) {
  await delay(150)
  const { addRoom } = useAdminRoomsStore.getState()
  addRoom(payload)
}

export async function updateRoomById(id, payload) {
  await delay(150)
  const { updateRoom } = useAdminRoomsStore.getState()
  updateRoom(id, payload)
}

export async function deleteRoomById(id) {
  await delay(150)
  const { deleteRoom } = useAdminRoomsStore.getState()
  deleteRoom(id)
}
