// src/components/ui/Badge.jsx
function Badge({ variant = 'default', className = '', children }) {
  const variants = {
    default:
      'bg-app-surface text-app-muted border border-app-border dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600',
    success:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    warning:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    danger:
      'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  }

  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}

export default Badge
