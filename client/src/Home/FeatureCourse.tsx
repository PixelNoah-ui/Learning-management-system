import CourseCard from "@/components/ui/CourseCard";

export default function FeatureCourse() {
  return (
    <div className="max-w-7xl mx-auto px-10 py-8 space-y-5">
      <h1 className="text-2xl font-medium md:text-3xl lg:text-4xl">
        Feature Course
      </h1>
      <CourseCard />
    </div>
  );
}
