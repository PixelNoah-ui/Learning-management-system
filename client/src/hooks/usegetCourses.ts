import { getCourses } from "@/api/getCourses";
import { useQuery } from "@tanstack/react-query";

export const useGetCourses = () => {
  const { data, isLoading } = useQuery({
    queryFn: getCourses,
    queryKey: ["courses"],
  });

  return { data, isLoading };
};
