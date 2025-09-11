import { getCourse } from "@/app/api/getCourse";
import { useQuery } from "@tanstack/react-query";

export const useGetCourse = (courseId: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["course", courseId],
    queryFn: () => getCourse(courseId),
    enabled: !!courseId,
  });

  return { data, isLoading };
};
