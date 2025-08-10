import { Skeleton } from "@/components/ui/skeleton";
import { Trash } from "lucide-react";

export default function Loading() {
  return (
    <div
      className="max-w-7xl mx-auto px-5 py-12 space-y-8"
      aria-busy="true"
      aria-label="Loading create module and lesson form"
    >
      <div className="space-y-6 text-center">
        <Skeleton className="h-10 w-72 mx-auto rounded-none" />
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

      {/* Form */}
      <form className="max-w-5xl mx-auto space-y-5 pointer-events-none select-none">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="space-y-2 basis-2/4">
            <Skeleton className="h-5 w-48 rounded-none" />
            <Skeleton className="h-10 rounded-none" />
          </div>
          <div className="space-y-2 basis-2/4">
            <Skeleton className="h-5 w-48 rounded-none" />
            <Skeleton className="h-10 rounded-none" />
          </div>
        </div>

        <div className="space-y-4 flex flex-col">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row gap-2 md:items-center"
            >
              {/* Title */}
              <div className="space-y-2 flex-1">
                <Skeleton className="h-5 w-40 rounded-none" />
                <Skeleton className="h-10 rounded-none" />
              </div>
              <div className="space-y-2 flex-1">
                <Skeleton className="h-5 w-28 rounded-none" />
                <Skeleton className="h-10 rounded-none" />
              </div>
              <div className="space-y-2 flex-1">
                <Skeleton className="h-5 w-64 rounded-none" />
                <Skeleton className="h-10 rounded-none" />
              </div>
              <div className="flex items-center justify-center w-10 md:mt-3.5">
                <Trash className="text-muted" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2.5">
          <Skeleton className="h-10 w-36 rounded-none" />
          <Skeleton className="h-10 w-36 rounded-none" />
        </div>

        <div className="flex justify-end">
          <Skeleton className="h-12 w-48 rounded-none" />
        </div>
      </form>
    </div>
  );
}
