import { auth } from "@/auth";
import { fetchWithAuth } from "@/lib/fetchwithAuth";
import { courseType } from "@/type/courseType";
import toast from "react-hot-toast";
interface EnrolledCourseType {
  _id: string;
  user: string;
  course: courseType;
  price: number;
}
export default async function getMycourse(): Promise<EnrolledCourseType[]> {
  const session = await auth();
  const response = await fetchWithAuth(
    `${process.env.NEXT_PUBLIC_API_URL}/courses/mycourse?userId=${session?.user?.id}`,
  );
  if (!response.ok) {
    const errorData = await response.json();
    toast.error(errorData.message || "Something went Wrong");
    return [];
  }
  const result = await response.json();

  return result.data;
}
