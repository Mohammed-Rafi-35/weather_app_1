export default function SkeletonLoader() {
  return (
    <div className="animate-pulse mt-4 space-y-4">
      {/* Main weather skeleton */}
      <div className="flex flex-col items-center gap-3 py-8">
        <div className="w-24 h-24 rounded-full bg-white/20" />
        <div className="w-44 h-16 rounded-2xl bg-white/20" />
        <div className="w-32 h-5 rounded-xl bg-white/15" />
        <div className="w-24 h-4 rounded-xl bg-white/10" />
      </div>
      {/* Grid skeleton — matches responsive grid §4.2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-20 rounded-2xl bg-white/15" />
        ))}
      </div>
      {/* Sun skeleton */}
      <div className="h-16 rounded-2xl bg-white/15" />
      {/* Forecast skeleton */}
      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="min-w-[110px] h-32 rounded-2xl bg-white/15 flex-shrink-0" />
        ))}
      </div>
    </div>
  );
}
