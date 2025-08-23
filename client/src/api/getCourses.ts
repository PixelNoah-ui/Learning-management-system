import { api } from "@/components/utils/api";

export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data.data;
};
