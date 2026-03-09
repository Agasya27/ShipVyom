export const SkeletonLoader = () => {
  return (
    <div className="animate-fade-in">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 columns — Info + Progress */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border shadow-card p-6 space-y-6">
          {/* Shipment info skeleton */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-5 w-28 animate-shimmer rounded" />
              <div className="h-5 w-16 animate-shimmer rounded-full" />
            </div>
            <div className="space-y-3 pt-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-3 w-20 animate-shimmer rounded" />
                  <div className="h-3 flex-1 animate-shimmer rounded" style={{ maxWidth: `${50 + Math.random() * 40}%` }} />
                </div>
              ))}
            </div>
          </div>
          {/* Progress tracker skeleton */}
          <div className="space-y-4 pt-2 border-t border-border">
            <div className="h-3 w-32 animate-shimmer rounded mt-4" />
            <div className="h-1.5 w-full animate-shimmer rounded-full" />
            <div className="flex justify-between pt-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 animate-shimmer rounded-full" />
                  <div className="h-2 w-12 animate-shimmer rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Right column — Route preview skeleton */}
        <div className="bg-navy rounded-xl p-6 space-y-6 min-h-[280px]">
          <div className="flex justify-between">
            <div className="h-4 w-12 animate-shimmer rounded" />
            <div className="h-4 w-12 animate-shimmer rounded" />
          </div>
          <div className="h-32 w-full animate-shimmer rounded-lg opacity-30" />
          <div className="h-2 w-full animate-shimmer rounded-full opacity-30" />
        </div>
      </div>
    </div>
  );
};