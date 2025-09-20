import { getMycourseDetail } from "@/app/api/getMycourseDetail";
import { MyCourseContent } from "./MyCourseContent";

interface MycourseParamms {
  params: {
    courseId: string;
  };
}

export default async function MYCoursePage({ params }: MycourseParamms) {
  const { courseId } = await params;
  const course = await getMycourseDetail(courseId);

  return (
    <div>
      <MyCourseContent course={course} />
    </div>
  );
}
