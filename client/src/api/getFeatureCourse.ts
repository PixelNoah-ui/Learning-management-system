import { api } from "@/components/utils/api";
import { courseType } from "@/type/courseType";

export const getFeatureCourse = async () => {
  const res = await api.get("/courses/popular");
  return res.data.data as courseType[];
};
