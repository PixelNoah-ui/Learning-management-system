import AdminCourseCard from "@/components/AdminCourseCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { courseType } from "@/type/courseType";
import { Suspense } from "react";
import { PaginationBar } from "@/components/PaginationBar";
import NoCourseFound from "@/components/NoCourseFound";
import { getCourses } from "../api/getCourses";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
interface pageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}
export default async function Page({ searchParams }: pageProps) {
  const session = await auth();

  if (!session || session.user.role !== "admin") {
    redirect("/unauthorized");
  }
  console.log("session", session);
  const { page } = await searchParams;
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-2 py-6">
      <div className="flex items-center justify-between gap-5 pb-4">
        <h1 className="text-2xl font-bold">Courses</h1>
        <Button className="px-8 font-bold" asChild>
          <Link href="/admin/course/create">Create Course</Link>
        </Button>
      </div>
      <div className="bg-border h-[1px] w-full" />
      <Suspense fallback={<LoadingSkeloton />}>
        <CourseLists page={page || "1"} />
      </Suspense>
    </div>
  );
}

function LoadingSkeloton() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 pt-10 lg:grid-cols-3 lg:gap-8 xl:grid-cols-4">
      {" "}
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="space-y-3 border text-center">
          <div className="relative h-48 w-full">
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
  );
}

async function CourseLists({ page }: { page: string }) {
  const { courses, totalPage } = await getCourses();
  if (courses.length === 0) return <NoCourseFound />;
  return (
    <div className="space-y-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 pt-10 lg:grid-cols-3 lg:gap-8 xl:grid-cols-4">
        {courses?.map((course: courseType) => (
          <AdminCourseCard key={course.slug} course={course} />
        ))}
      </div>
      <PaginationBar totalPage={totalPage} currentPage={parseInt(page)} />
    </div>
  );
}
