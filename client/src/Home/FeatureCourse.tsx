"use client";
import CourseCard from "@/components/CourseCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetFeatureCourse } from "@/hooks/usegetFeatureCourse";

export default function FeatureCourse() {
  const { data, isLoading } = useGetFeatureCourse();
  return (
    <div className="max-w-7xl mx-auto px-10 py-8 space-y-5">
      <h1 className="text-2xl font-medium md:text-3xl lg:text-4xl">
        Feature Course
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          data?.map((course) => (
            <CourseCard course={course} key={course.slug} />
          ))
        )}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="border space-y-3 text-center">
          <div className="relative w-full h-48">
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
    </>
  );
}
