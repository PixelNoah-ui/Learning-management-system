import AdminCourseCard from "@/components/AdminCourseCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Page() {
  return (
    <div className="max-w-7xl mx-auto px-2 py-6">
      <div className="flex pb-4 items-center justify-between gap-5">
        <h1 className="text-2xl font-bold">Courses</h1>
        <Button className="px-8 font-bold" asChild>
          <Link href="/admin/course/create">Create Course</Link>
        </Button>
      </div>
      <div className="h-[1px] w-full bg-border" />
      <div className="max-w-6xl pt-10 mx-auto grid grid-cols-1 px-4 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <AdminCourseCard key={i} />
        ))}
      </div>
    </div>
  );
}
