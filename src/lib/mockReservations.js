// src/lib/mockReservations.js

export const MOCK_RESERVATIONS = [
  {
    id: 'r1',
    roomId: '1',
    guestName: 'Juan Pérez',
    checkIn: '2026-01-10',
    checkOut: '2026-01-12',
    guests: 2,
    status: 'confirmada', // o 'cancelada'
  },
  {
    id: 'r2',
    roomId: '2',
    guestName: 'María García',
    checkIn: '2026-01-15',
    checkOut: '2026-01-18',
    guests: 4,
    status: 'pendiente',
  },
]
