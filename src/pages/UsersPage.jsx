// src/pages/UsersPage.jsx
import PageHeader from '@components/ui/PageHeader'
import Card from '@components/ui/Card'
import Button from '@components/ui/Button'

const MOCK_USERS = [
  { id: '1', name: 'Admin General', email: 'admin@hotel.test', role: 'admin', status: 'activo' },
  { id: '2', name: 'Recepción Día', email: 'recepcion.dia@hotel.test', role: 'staff', status: 'activo' },
  { id: '3', name: 'Recepción Noche', email: 'recepcion.noche@hotel.test', role: 'staff', status: 'inactivo' },
]

function UsersPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Usuarios"
        description="Usuarios del sistema y roles."
      />

      <Card className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#1f2933] dark:text-slate-100">
            Listado de usuarios
          </h3>
          <Button variant="primary" size="sm">
            Crear usuario
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-xs text-app-muted border-b border-app-border dark:text-slate-400 dark:border-slate-800">
              <tr>
                <th className="py-2 pr-3 text-left">Nombre</th>
                <th className="py-2 px-3 text-left">Email</th>
                <th className="py-2 px-3 text-left">Rol</th>
                <th className="py-2 px-3 text-left">Estado</th>
                <th className="py-2 pl-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((user, index) => {
                const isEven = index % 2 === 0
                return (
                  <tr
                    key={user.id}
                    className={`border-b border-app-border last:border-b-0 ${
                      isEven ? 'bg-app-surface/40' : 'bg-white'
                    } dark:border-slate-800 dark:bg-slate-900/40`}
                  >
                    <td className="py-2 pr-3 text-[#1f2933] dark:text-slate-100">
                      {user.name}
                    </td>
                    <td className="py-2 px-3 text-[#1f2933] dark:text-slate-100">
                      {user.email}
                    </td>
                    <td className="py-2 px-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] ${
                          user.role === 'admin'
                            ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                            : 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                        }`}
                      >
                        {user.role === 'admin' ? 'Admin' : 'Staff'}
                      </span>
                    </td>
                    <td className="py-2 px-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] ${
                          user.status === 'activo'
                            ? 'bg-green-50 text-green-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                            : 'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {user.status === 'activo' ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="py-2 pl-3 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 text-xs"
                      >
                        Editar
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-app-muted dark:text-slate-400">
          Esta sección es solo visual; en una versión real aquí se integraría un CRUD de usuarios con roles y permisos.
        </p>
      </Card>
    </div>
  )
}

export default UsersPage
