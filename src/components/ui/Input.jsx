// src/components/ui/Input.jsx
function Input({ className = '', ...props }) {
  return (
    <input
      className={[
        'w-full rounded-lg border border-app-border bg-app-surface px-3 py-2',
        'text-sm text-[#1f2933] placeholder:text-app-muted outline-none',
        'focus:border-app-accent focus:ring-2 focus:ring-app-accent/30 focus:ring-offset-0',
        'dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50 dark:placeholder:text-slate-400',
        className,
      ].join(' ')}
      {...props}
    />
  )
}

export default Input
