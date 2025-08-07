import CourseCard from "@/components/CourseCard";

export default function FeatureCourse() {
  return (
    <div className="max-w-7xl mx-auto px-10 py-8 space-y-5">
      <h1 className="text-2xl font-medium md:text-3xl lg:text-4xl">
        Feature Course
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {" "}
        {Array.from({ length: 4 }).map((_, i) => (
          <CourseCard key={i} />
        ))}
      </div>
    </div>
  );
}
