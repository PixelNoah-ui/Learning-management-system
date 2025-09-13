import { courseType } from "@/type/courseType";

export default async function getMycourse() {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/courses/mycourse`
  );
  if (!response.ok) {
    const errorData = await response.json();
    console.log(errorData.message || "something wrong");
    return [];
  }
  const result = await response.json();
  return result.data as courseType[];
}
