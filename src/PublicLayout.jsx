// src/PublicLayout.jsx
import { Link, Outlet } from 'react-router-dom'
import ThemeToggle from '@/components/ThemeToggle'
import './index.css'

function PublicLayout() {
  return (
    <div className="min-h-screen bg-app-bg text-[#1f2933] flex flex-col dark:bg-slate-950 dark:text-slate-50">
      <header className="border-b border-app-border bg-app-surface/70 backdrop-blur-sm dark:bg-slate-900/70 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 text-sm">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="font-semibold text-[#1f2933] hover:opacity-90 dark:text-slate-50 dark:hover:text-slate-200"
            >
              Home
            </Link>
            <Link
              to="/rooms"
              className="text-app-muted hover:opacity-90 dark:text-slate-300 dark:hover:text-slate-100"
            >
              Habitaciones
            </Link>
            <Link
              to="/profile"
              className="text-app-muted hover:opacity-90 dark:text-slate-300 dark:hover:text-slate-100"
            >
              Perfil
            </Link>
          </div>
          <ThemeToggle />
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 flex-1">
        <Outlet />
      </main>

      <footer className="mt-8 border-t border-app-border px-4 py-4 text-sm text-app-muted dark:border-slate-800 dark:text-slate-400">
        © Hotel Booking
      </footer>
    </div>
  )
}

export default PublicLayout
