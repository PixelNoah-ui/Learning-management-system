import { api } from "@/components/utils/api";
import { courseType } from "@/type/courseType";
interface getCourseProps {
  course: courseType;
  relatedCourse: courseType[];
}
export const getCourse = async (courseId: string) => {
  const res = await api.get(`/courses/${courseId}`);

  return res.data.data as getCourseProps;
};
