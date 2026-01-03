// src/components/ui/Card.jsx
function Card({ className = '', children, ...props }) {
  return (
    <section
      className={[
        'rounded-xl border border-app-border bg-app-surface text-[#1f2933]',
        'shadow-soft transition-transform transition-shadow duration-150',
        'hover:translate-y-[0.5px] hover:shadow-md',
        'dark:bg-slate-900 dark:border-slate-800 dark:text-slate-50',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </section>
  )
}

export default Card
