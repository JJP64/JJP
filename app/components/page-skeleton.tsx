import { Skeleton } from "./ui/skeleton";

// Loading skeleton of a page (HMX-013): a title and three blocks,
// the same shape as the dashboard.

export default function PageSkeleton() {
  return (
    <div role="status" className="mx-auto w-full max-w-6xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <span className="sr-only">Chargement…</span>
      <Skeleton className="h-4 w-30" />
      <Skeleton className="mt-2 h-2 w-40 max-w-full" />
      <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((block) => (
          <div key={block} className="rounded-xl border border-gray-200 bg-surface p-3">
            <Skeleton className="h-3 w-20" />
            <div className="mt-3 space-y-2">
              {[0, 1, 2].map((row) => (
                <div key={row} className="space-y-1">
                  <Skeleton className="h-1 w-12" />
                  <Skeleton className="h-2 w-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
