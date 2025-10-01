import { FormData } from "@/app/admin/course/create/page";
import { createCourse as createCourseAPi } from "@/app/api/createCourse";
import { courseType } from "@/type/courseType";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function useCreateCourse() {
  const router = useRouter();
  const { mutate: mutateCourse, isPending } = useMutation({
    mutationFn: (data: FormData) => createCourseAPi(data),
    onSuccess: (data: courseType) => {
      router.push(`/course/${data._id}/modules`);
    },
    onError: (error) => {
      toast.error(error.message || "Somthing went wrong");
    },
  });

  return { mutateCourse, isPending };
}
