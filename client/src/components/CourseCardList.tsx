import CourseCard from "./CourseCard";
import { PaginationBar } from "./PaginationBar";
import NoCourseFound from "./NoCourseFound";
import { getCourses } from "@/app/api/getCourses";

interface PageProps {
  searchParams: {
    categorys?: string[] | string;
    page?: string;
    sort?: string;
  };
}
export default async function CourseCardList({ searchParams }: PageProps) {
  const { courses, totalPage } = await getCourses(searchParams);
  if (courses.length === 0) return <NoCourseFound />;

  const currentPage = parseInt(searchParams.page || "1", 10) || 1;
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 group-has-[[data-pending]]:animate-pulse">
        {courses?.map((course) => (
          <CourseCard course={course} key={course.slug} />
        ))}
      </div>
      <PaginationBar currentPage={currentPage} totalPage={totalPage} />
    </div>
  );
}
