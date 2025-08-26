"use client";
import AdminCourseCard from "@/components/AdminCourseCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetCourses } from "@/hooks/usegetCourses";
import Link from "next/link";
import { courseType } from "@/type/courseType";
import { PaginationBar } from "@/components/PaginationBar";

export default function Page() {
  const { data, isLoading } = useGetCourses();

  return (
    <div className="max-w-7xl mx-auto px-2 space-y-8 py-6">
      <div className="flex pb-4 items-center justify-between gap-5">
        <h1 className="text-2xl font-bold">Courses</h1>
        <Button className="px-8 font-bold" asChild>
          <Link href="/admin/course/create">Create Course</Link>
        </Button>
      </div>
      <div className="h-[1px] w-full bg-border" />
      <div className="max-w-6xl pt-10 mx-auto grid grid-cols-1 px-4 gap-4  lg:grid-cols-3 xl:grid-cols-4 lg:gap-8">
        {isLoading ? (
          <LoadingSkeloton />
        ) : (
          data?.map((course: courseType) => (
            <AdminCourseCard key={course.slug} course={course} />
          ))
        )}
      </div>
      <PaginationBar currentPage={34} totalPage={40} />
    </div>
  );
}

function LoadingSkeloton() {
  return (
    <>
      {" "}
      {Array.from({ length: 12 }).map((_, i) => (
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
