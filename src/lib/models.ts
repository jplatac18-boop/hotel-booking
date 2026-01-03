// src/lib/models.ts 
export type Room = {
  id: string
  name: string
  pricePerNight: number
  capacity: number
  amenities: string[]
}

export type Reservation = {
  id: string
  roomId: string
  guestName: string
  checkIn: string
  checkOut: string
  guests: number
  status: 'confirmada' | 'pendiente' | 'cancelada'
}
