import { auth } from "@/auth";
import { fetchWithAuth } from "@/lib/fetchwithAuth";
import { courseType } from "@/type/courseType";
interface EnrolledCourseType {
  _id: string;
  user: string;
  course: courseType;
  price: number;
}
export default async function getMycourse(): Promise<EnrolledCourseType[]> {
  const session = await auth();
  const response = await fetchWithAuth(
    `${process.env.NEXT_PUBLIC_API_URL}/courses/mycourse?userId=${session?.user?.id}`
  );
  if (!response.ok) {
    const errorData = await response.json();
    console.log(errorData.message || "something wrong");
    return [];
  }
  const result = await response.json();

  return result.data;
}
