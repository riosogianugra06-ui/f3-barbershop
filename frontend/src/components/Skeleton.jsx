export function SkeletonCard() {
  return (
    <div className="bg-[#16161f] border border-white/[0.06] rounded-xl p-5 animate-pulse space-y-3">
      <div className="h-5 bg-white/10 rounded w-3/4" />
      <div className="h-4 bg-white/10 rounded w-1/2" />
      <div className="h-4 bg-white/10 rounded w-2/3" />
    </div>
  )
}

export function SkeletonTable({ rows = 5, cols = 4 }) {
  return (
    <div className="animate-pulse space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 bg-[#16161f] border border-white/[0.06] rounded-lg p-4">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className="h-4 bg-white/10 rounded flex-1" />
          ))}
        </div>
      ))}
    </div>
  )
}

export function SkeletonStat() {
  return (
    <div className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 animate-pulse">
      <div className="h-8 bg-white/10 rounded w-16 mb-2" />
      <div className="h-4 bg-white/10 rounded w-20" />
    </div>
  )
}

export function SkeletonList({ count = 3 }) {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-5 space-y-2">
          <div className="h-5 bg-white/10 rounded w-2/3" />
          <div className="h-4 bg-white/10 rounded w-1/3" />
        </div>
      ))}
    </div>
  )
}
