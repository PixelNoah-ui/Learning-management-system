import { courseType } from "@/type/courseType";
import { FormData } from "../admin/course/create/page";

export async function createCourse(data: FormData): Promise<courseType> {
  const response = await fetch(
    `${process.env.NEXTAUTH_URL}/courses/create-course`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create course");
  }

  const result = await response.json();
  return result.data;
}
