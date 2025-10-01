import { auth } from "@/auth";
import { courseType } from "@/type/courseType";

export async function getMycourseDetail(courseId: string): Promise<courseType> {
  const session = await auth();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/courses/mycourse/${courseId}?userId=${session?.user?.id}`,
  );
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to fetch course details");
  }
  const data = await response.json();

  return data.data;
}
