import { getCourses } from "../api/getCourses";
import SearchFields from "./SerachFiled";

export default async function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { courses } = await getCourses();

  const collections = Array.from(
    new Map(
      courses.map((value) => [value.category.slug, value.category]) // key = slug
    ).values()
  );

  return <SearchFields categorys={collections}>{children}</SearchFields>;
}
