export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="card">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-t-lg bg-gray-100">
            <div className="h-full w-full skeleton" />
          </div>
          <div className="space-y-3 p-4">
            <div className="h-4 w-3/4 skeleton rounded" />
            <div className="h-3 w-1/2 skeleton rounded" />
            <div className="h-3 w-1/3 skeleton rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}


