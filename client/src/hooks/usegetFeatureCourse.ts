import { getFeatureCourse } from "@/app/api/getFeatureCourse";
import { useQuery } from "@tanstack/react-query";

export const useGetFeatureCourse = () => {
  const { data, isLoading } = useQuery({
    queryFn: getFeatureCourse,
    queryKey: ["featureCourse"],
  });

  return { data, isLoading };
};
