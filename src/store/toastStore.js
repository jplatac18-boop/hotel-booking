// src/store/toastStore.js
import { create } from 'zustand'

export const useToastStore = create((set) => ({
  message: '',
  type: 'success', // 'success' | 'error'
  show: false,
  action: null, // { label: string, onClick: () => void } | null

  showToast: (message, type = 'success', action = null) =>
    set({ message, type, show: true, action }),

  hideToast: () => set({ show: false, action: null }),
}))
