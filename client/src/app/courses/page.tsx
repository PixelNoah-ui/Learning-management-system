import CourseCard from "@/components/CourseCard";

export default async function Page() {
  return (
    <div className="max-w-7xl flex flex-col mx-auto py-6 sm:grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <CourseCard key={i} />
      ))}
    </div>
  );
}
