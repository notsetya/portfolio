import { Skeleton } from '@/components/ui/skeleton'

/** Loading state saat ISR cache miss — semua halaman frontend */
export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 lg:px-10 lg:py-40">
      <Skeleton className="h-4 w-28 rounded-xl" />
      <Skeleton className="mt-6 h-12 w-2/3 rounded-xl md:h-16" />
      <Skeleton className="mt-8 h-4 w-1/2 rounded-xl" />

      <div className="mt-20 space-y-10">
        {Array.from({ length: 3 }).map((_, i) => (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-12" key={i}>
            <Skeleton className="h-4 w-8 rounded-xl" />
            <Skeleton className="h-8 w-64 rounded-xl" />
            <Skeleton className="h-4 w-40 rounded-xl lg:ml-auto" />
          </div>
        ))}
      </div>
    </div>
  )
}
