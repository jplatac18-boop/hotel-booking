// src/components/RoomDetailSkeleton.jsx
function RoomDetailSkeleton() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <section className="h-6 w-32 bg-app-border/60 dark:bg-slate-700 rounded animate-pulse" />

      <div className="p-4 md:p-6 rounded-xl border border-app-border bg-app-surface space-y-4 animate-pulse dark:bg-slate-900 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-2">
            <div className="h-6 w-40 bg-app-border/60 dark:bg-slate-700 rounded" />
            <div className="h-4 w-32 bg-app-border/40 dark:bg-slate-700/80 rounded" />
            <div className="h-3 w-44 bg-app-border/30 dark:bg-slate-700/60 rounded" />
          </div>
          <div className="h-6 w-20 bg-app-border/60 dark:bg-slate-700 rounded-full" />
        </div>

        <div className="space-y-3">
          <div className="h-3 w-28 bg-app-border/40 dark:bg-slate-700/80 rounded" />
          <div className="flex flex-wrap gap-2">
            <div className="h-6 w-20 bg-app-border/40 dark:bg-slate-700/80 rounded-full" />
            <div className="h-6 w-24 bg-app-border/40 dark:bg-slate-700/80 rounded-full" />
            <div className="h-6 w-16 bg-app-border/40 dark:bg-slate-700/80 rounded-full" />
          </div>
          <div className="h-5 w-32 bg-app-border/60 dark:bg-slate-700 rounded" />
        </div>

        <div className="flex gap-2">
          <div className="h-10 flex-1 bg-app-border/60 dark:bg-slate-700 rounded-md" />
          <div className="h-10 flex-1 bg-app-border/40 dark:bg-slate-700/80 rounded-md" />
        </div>
      </div>
    </main>
  )
}

export default RoomDetailSkeleton
