import { Skeleton } from "@/components/ui/skeleton";

export default function MyCourseSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-7">
      <div className="flex flex-col items-center space-y-2">
        <Skeleton className="h-8 w-40" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-72" />
          <Skeleton className="h-5 w-5 rounded-full" />
        </div>
      </div>

      <div className="flex lg:justify-end justify-center px-4">
        <Skeleton className="h-10 w-48" />
      </div>

      <div className="flex flex-col sm:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
