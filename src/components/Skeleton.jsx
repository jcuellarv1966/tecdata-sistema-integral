export function Skeleton({ className = '' }) {
  return <span aria-hidden="true" className={`block animate-pulse rounded bg-line/70 ${className}`} />
}

export function CardSkeleton({ rows = 3, className = '' }) {
  return (
    <div className={`rounded-card border border-line bg-white p-4 ${className}`} aria-hidden="true">
      <Skeleton className="mb-3 h-4 w-1/3" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="mb-2 h-3 w-full" />
      ))}
    </div>
  )
}

export function TableSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-2" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-10 w-full" />
      ))}
    </div>
  )
}
