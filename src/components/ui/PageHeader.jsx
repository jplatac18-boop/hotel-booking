// src/components/ui/PageHeader.jsx
function PageHeader({ title, description }) {
  return (
    <header className="mb-4">
      <h2 className="text-2xl font-semibold text-[#1f2933] dark:text-slate-50">
        {title}
      </h2>
      {description && (
        <p className="mt-1 text-sm text-app-muted dark:text-slate-400">
          {description}
        </p>
      )}
    </header>
  )
}

export default PageHeader
