import { api } from "@/components/utils/api";
import { courseType } from "@/type/courseType";

export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data.data as courseType[];
};
