import { courseType } from "@/type/courseType";
interface getCourseProps {
  course: courseType;
  relatedCourse: courseType[];
}
export const getCourse = async (courseId: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/courses/${courseId}`
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || data.error || "unkown Error");
  }

  return data.data as getCourseProps;
};
