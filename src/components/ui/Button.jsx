// src/components/ui/Button.jsx
function Button({ className = '', variant = 'primary', size = 'md', ...props }) {
  const variants = {
    primary:
      'bg-app-accent text-[#1f2933] hover:bg-app-accentSoft dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300',
    secondary:
      'bg-app-bg text-app-muted border border-app-border hover:bg-app-surface dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800',
    ghost:
      'bg-transparent text-app-muted hover:bg-app-bg dark:text-slate-300 dark:hover:bg-slate-900',
    destructive:
      'bg-red-500 text-[#1f2933] hover:bg-red-600 dark:bg-red-500 dark:text-slate-50 dark:hover:bg-red-600',
  }

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 text-sm',
    lg: 'h-10 px-5 text-sm',
  }

  return (
    <button
      className={[
        'inline-flex items-center justify-center rounded-lg font-medium',
        'transition-transform transition-colors duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-app-accent',
        'hover:-translate-y-[1px] hover:shadow-md active:translate-y-0',
        variants[variant],
        sizes[size],
        className,
      ].join(' ')}
      {...props}
    />
  )
}

export default Button
