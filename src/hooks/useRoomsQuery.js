// src/hooks/useRoomsQuery.js
import { useQuery } from '@tanstack/react-query'
import { fetchRooms } from '@/lib/api'

export function useRoomsQuery() {
  return useQuery({
    queryKey: ['rooms'],
    queryFn: fetchRooms,
  })
}
