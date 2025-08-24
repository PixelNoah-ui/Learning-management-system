"use client";
import CourseCard from "@/components/CourseCard";
import { useGetCourses } from "@/hooks/usegetCourses";

export default function Page() {
  const { data } = useGetCourses();

  return (
    <div className="max-w-7xl mx-auto py-6 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {data?.map((course) => (
          <CourseCard course={course} key={course.slug} />
        ))}
      </div>
    </div>
  );
}
