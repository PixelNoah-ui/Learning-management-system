import { Suspense } from "react";
import CourseCardList from "@/components/CourseCardList";
import { Skeleton } from "@/components/ui/skeleton";
interface PageProps {
  searchParams: Promise<{
    categorys?: string[] | string;
    page?: string;
    sort?: string;
  }>;
}
export default function Page({ searchParams }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6">
      <Suspense fallback={<LoadingSkeleton />}>
        <CourseCardList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-3 border text-center">
            <div className="relative aspect-[4/3] w-full">
              <Skeleton className="absolute inset-0 h-full w-full" />
            </div>

            <div className="space-y-2 px-5 py-6">
              <div className="flex items-center justify-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="mx-auto h-5 w-3/4" />
            </div>

            <div className="flex items-center justify-between border px-5 py-4 text-sm">
              <div className="flex items-center gap-4">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-4 w-12" />
              </div>
              <Skeleton className="h-4 w-10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
