// src/components/ui/Toast.jsx
import { useEffect } from 'react'
import { useToastStore } from '@/store/toastStore'

function Toast() {
  const { message, type, show, hideToast } = useToastStore()

  useEffect(() => {
    if (!show) return
    const id = setTimeout(hideToast, 3000)
    return () => clearTimeout(id)
  }, [show, hideToast])

  if (!show) return null

    const base =
    'fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg shadow-soft text-sm'
    const variants = {
    success: 'bg-emerald-500 text-white dark:bg-emerald-600',
    error: 'bg-rose-500 text-white dark:bg-rose-600',
    }

  return (
    <div className={`${base} ${variants[type]}`}>
      {message}
    </div>
  )
}

export default Toast
