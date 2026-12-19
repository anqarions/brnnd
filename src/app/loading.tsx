import { Skeleton } from '@/components/ui';

/**
 * Next.js App Router loading fallback displayed automatically during route transitions.
 */
export default function Loading() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <Skeleton className="h-7 w-44 rounded-md" />
          <Skeleton className="h-12 w-full max-w-[460px]" />
          <Skeleton className="h-12 w-4/5 max-w-[380px]" />
          <Skeleton className="h-5 w-full max-w-[480px]" />
          <Skeleton className="h-5 w-3/4 max-w-[360px]" />
          <div className="flex items-center gap-3 pt-2">
            <Skeleton className="h-12 w-48 rounded-2xl" />
            <Skeleton className="h-12 w-32 rounded-lg" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <Skeleton className="w-full aspect-[4/3.35] rounded-[28px]" />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-[18px]" />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-[22px] border border-gray-100 overflow-hidden bg-white">
            <Skeleton className="w-full aspect-[16/10] rounded-none" />
            <div className="p-6 flex items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-56" />
              </div>
              <Skeleton className="h-5 w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
