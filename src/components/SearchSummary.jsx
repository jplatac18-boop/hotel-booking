// src/components/SearchSummary.jsx
import { useBookingStore } from '@/store/bookingStore'

function formatDate(value) {
  if (!value) return 'No seleccionada'
  return value
}

function SearchSummary() {
  const search = useBookingStore((s) => s.search)
  const hasDates = search.checkIn && search.checkOut

  return (
    <section className="mb-4 rounded-xl border border-app-border bg-app-surface/80 px-4 py-3 text-sm flex flex-wrap items-center gap-3 dark:bg-slate-900/80 dark:border-slate-800">
      <span className="font-medium text-[#1f2933] dark:text-slate-100">
        Búsqueda actual
      </span>
      <span className="text-app-muted dark:text-slate-400">
        Entrada:{' '}
        <span className="font-medium text-[#1f2933] dark:text-slate-100">
          {formatDate(search.checkIn)}
        </span>
      </span>
      <span className="text-app-muted dark:text-slate-400">
        Salida:{' '}
        <span className="font-medium text-[#1f2933] dark:text-slate-100">
          {formatDate(search.checkOut)}
        </span>
      </span>
      <span className="text-app-muted dark:text-slate-400">
        Huéspedes:{' '}
        <span className="font-medium text-[#1f2933] dark:text-slate-100">
          {search.guests}
        </span>
      </span>

      {!hasDates && (
        <span className="ml-auto text-xs text-app-danger dark:text-rose-300">
          Completa fechas desde la página de inicio.
        </span>
      )}
    </section>
  )
}

export default SearchSummary
