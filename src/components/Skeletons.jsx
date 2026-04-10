/**
 * Skeleton loader for movie cards — provides visual loading feedback
 */
export function MovieCardSkeleton() {
  return (
    <div className="rounded-lg overflow-hidden bg-card animate-pulse-soft">
      <div className="aspect-[2/3] bg-muted" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/2" />
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 20 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailsSkeleton() {
  return (
    <div className="animate-pulse-soft">
      <div className="h-[60vh] bg-muted" />
      <div className="container mx-auto px-4 -mt-32 relative z-10 space-y-4">
        <div className="h-10 bg-muted rounded w-1/3" />
        <div className="h-6 bg-muted rounded w-1/4" />
        <div className="h-24 bg-muted rounded w-2/3" />
      </div>
    </div>
  );
}
