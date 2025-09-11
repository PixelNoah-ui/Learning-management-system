import { courseType } from "@/type/courseType";
interface CourseFilter {
  categorys?: string[] | string;
  page?: string;
  sort?: string;
  price_min?: string;
  price_max?: string;
}
export const getCourses = async (filter: CourseFilter = {}) => {
  const params = new URLSearchParams();

  if (filter.categorys) {
    if (Array.isArray(filter.categorys)) {
      filter.categorys.forEach((cat) => params.append("category", cat));
    } else {
      // single string
      params.append("category", filter.categorys);
    }
  }
  if (filter.page) params.append("page", filter.page);
  if (filter.sort) params.append("sort", filter.sort);
  if (filter.price_min) params.append("price_min", filter.price_min);
  if (filter.price_max) params.append("price_max", filter.price_max);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/courses${params.toString() ? `?${params}` : ""}`
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || data.error || "unkown Error");
  }

  return {
    courses: data.data as courseType[],
    totalPage: data.totalPage as number,
  };
};
