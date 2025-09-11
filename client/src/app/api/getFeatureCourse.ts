import { courseType } from "@/type/courseType";

export const getFeatureCourse = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/courses/popular`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || data.error || "something Wrong");

  return data.data as courseType[];
};
