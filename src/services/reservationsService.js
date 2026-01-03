// src/services/reservationsService.js
import { useAdminReservationsStore } from '@/store/adminReservationsStore'

const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export async function listReservations() {
  // simula GET /reservations
  await delay(200)
  const state = useAdminReservationsStore.getState()
  return state.reservations
}

export async function createReservation(payload) {
  // simula POST /reservations
  await delay(200)
  const { addReservation } = useAdminReservationsStore.getState()
  addReservation(payload)
}

export async function cancelReservationById(id) {
  // simula PATCH /reservations/:id/cancel
  await delay(200)
  const { cancelReservation } = useAdminReservationsStore.getState()
  cancelReservation(id)
}
