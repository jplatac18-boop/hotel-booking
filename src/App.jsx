// src/App.jsx
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import ThemeToggle from '@/components/ThemeToggle'

function App() {
  const location = useLocation()

  const routes = [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/reservations', label: 'Reservas' },
    { to: '/admin/rooms', label: 'Habitaciones' },
    { to: '/admin/users', label: 'Usuarios' },
  ]

  const currentRoute = routes.find((r) => r.to === location.pathname)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-app-bg text-app-foreground flex dark:bg-slate-950 dark:text-slate-50">
      {/* Sidebar */}
      <aside className="w-64 border-r border-app-border bg-app-surface/60 p-4 hidden md:flex flex-col dark:bg-slate-900/60 dark:border-slate-800">
        <div className="mb-6">
          <h1 className="text-xl font-semibold">Hotel Admin</h1>
          <p className="text-xs text-app-muted dark:text-slate-400">
            Panel de administración
          </p>
        </div>

        <nav className="space-y-1 text-sm">
          {routes.map((route) => (
            <NavLink
              key={route.to}
              to={route.to}
              className={({ isActive }) =>
                [
                  'block px-3 py-2 rounded-lg transition-colors',
                  isActive
                    ? 'bg-app-surface text-app-foreground dark:bg-slate-800'
                    : 'text-app-foreground-soft hover:bg-app-surface dark:text-slate-300 dark:hover:bg-slate-800/80',
                ].join(' ')
              }
              end={route.to === '/admin'}
            >
              {route.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Área principal */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-14 border-b border-app-border bg-app-surface/60 flex items-center justify-between px-4 dark:bg-slate-900/60 dark:border-slate-800">
          <span className="text-sm text-app-muted dark:text-slate-400">
            Admin /{' '}
            <span className="text-app-foreground dark:text-slate-100">
              {currentRoute?.label ?? 'Dashboard'}
            </span>
          </span>
          <div className="flex items-center gap-3 text-sm">
            <ThemeToggle />
            <span className="text-app-foreground-soft dark:text-slate-300">
              Admin User
            </span>
            <div className="h-8 w-8 rounded-full bg-app-border dark:bg-slate-700" />
          </div>
        </header>

        {/* Contenido de la ruta hija */}
        <main className="flex-1 p-4 md:p-6 bg-app-bg dark:bg-slate-950">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default App
