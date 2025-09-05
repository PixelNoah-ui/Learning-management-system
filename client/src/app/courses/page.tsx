import { Suspense } from "react";
import CourseCardList from "@/components/CourseCardList";
import { Skeleton } from "@/components/ui/skeleton";
interface PageProps {
  searchParams: {
    categorys?: string[] | string;
    page?: string;
    sort?: string;
  };
}
export default function Page({ searchParams }: PageProps) {
  return (
    <div className="max-w-7xl w-full mx-auto py-6 px-4">
      <Suspense fallback={<LoadingSkeleton />}>
        <CourseCardList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="  grid grid-cols-1 sm:grid-cols-2   md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="border space-y-3 text-center">
            <div className="relative w-full aspect-[4/3]">
              <Skeleton className="absolute inset-0 h-full w-full" />
            </div>

            <div className="px-5 py-6 space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-5 w-3/4 mx-auto" />
            </div>

            <div className="flex items-center border px-5 py-4 justify-between text-sm">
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
