"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function MyCourseSkeleton() {
  return (
    <div className="flex max-w-7xl flex-col lg:flex-row h-[400px] md:h-screen mx-auto px-4 lg:px-10 py-6 gap-3">
      <aside className="hidden lg:block basis-1.5/5">
        <div className="py-8 text-center bg-border">
          <Skeleton className="mx-auto h-8 w-3/4" />
        </div>

        <div className="px-4 py-6 space-y-6">
          {Array.from({ length: 2 }).map((_, sectionIndex) => (
            <div key={sectionIndex} className="space-y-4">
              <Skeleton className="h-6 w-2/3" />

              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, lessonIndex) => (
                  <div
                    key={lessonIndex}
                    className="flex justify-between gap-3 py-2 border-b border-border"
                  >
                    <div className="flex gap-4 w-fit">
                      <Skeleton className="h-5 w-5 rounded-full" />
                      <div className="flex flex-col gap-2">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                    </div>
                    <Skeleton className="h-8 w-8 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <div className="flex-1 border md:sticky md:top-25 rounded-lg h-[400px]">
        <Skeleton className="w-full h-full rounded-lg" />
      </div>
    </div>
  );
}
