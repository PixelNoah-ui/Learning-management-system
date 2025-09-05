import { getCourses } from "@/api/getCourses";
import CourseCard from "./CourseCard";
import { PaginationBar } from "./PaginationBar";

interface PageProps {
  searchParams: {
    categorys?: string[] | string;
    page?: string;
    sort?: string;
  };
}
export default async function CourseCardList({ searchParams }: PageProps) {
  const data = await getCourses(searchParams);
  const totalpage = data.length;
  const currentPage = parseInt(searchParams.page || "1", 10) || 1;
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 group-has-[[data-pending]]:animate-pulse">
        {data?.map((course) => (
          <CourseCard course={course} key={course.slug} />
        ))}
      </div>
      <PaginationBar currentPage={currentPage} totalPage={totalpage} />
    </div>
  );
}
