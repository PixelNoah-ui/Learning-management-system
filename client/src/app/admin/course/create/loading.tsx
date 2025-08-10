import { Skeleton } from "@/components/ui/skeleton";

export default function CreateCourseSkeleton() {
  return (
    <div
      className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-8"
      aria-busy="true"
      aria-label="Loading create course form"
    >
      <div className="space-y-6 text-center">
        <Skeleton className="h-10 w-48 mx-auto rounded-none" />
        <div className="flex items-center justify-center gap-4">
          <div className="relative flex flex-col items-center">
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-4 w-20 mt-2 rounded" />
          </div>
          <Skeleton className="h-[3px] w-16 sm:w-32 rounded" />
          <div className="relative flex flex-col items-center">
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-4 w-20 mt-2 rounded" />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1.5">
          <Skeleton className="h-5 w-32 rounded-none" />
          <Skeleton className="h-10 rounded-none" />
        </div>

        <div className="space-y-1.5">
          <Skeleton className="h-5 w-28 rounded-none" />
          <Skeleton className="h-10 rounded-none" />
        </div>

        <div className="space-y-1.5">
          <Skeleton className="h-5 w-44 rounded-none" />
          <Skeleton className="h-24 rounded-none" />
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-5 w-20 rounded-none" />
            <Skeleton className="h-10 rounded-none" />
          </div>
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-5 w-28 rounded-none" />
            <Skeleton className="h-10 rounded-none" />
          </div>
        </div>

        <div className="space-y-2">
          <Skeleton className="h-5 w-60 rounded-none" />
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <Skeleton className="flex-grow h-10 rounded-none" />
              <Skeleton className="h-10 w-24 rounded-none" />
            </div>
          ))}
          <Skeleton className="h-10 w-36 rounded-none" />
        </div>

        <div className="flex justify-end">
          <Skeleton className="h-10 w-48 rounded-none" />
        </div>
      </div>
    </div>
  );
}
