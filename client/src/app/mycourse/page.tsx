import CourseCard from "@/components/CourseCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookOpen, GraduationCap } from "lucide-react";
import getMycourse from "../api/getMycourse";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import MyCourseCard from "@/components/MyCourseCard";

export default async function MyCoursePage() {
  const courses = await getMycourse();
  if (courses.length === 0) {
    return (
      <div className="max-w-3xl mx-auto flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <BookOpen className="w-16 h-16 text-muted-foreground" />
        <h2 className="text-2xl font-semibold">No Courses Enrolled</h2>
        <p className="text-muted-foreground">
          You haven’t enrolled in any courses yet. Explore our courses and start
          learning today!
        </p>
        <Button asChild className="rounded-none py-2">
          <Link href="/courses">Browse Courses</Link>
        </Button>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-7">
      <div className="flex flex-col items-center">
        <h1 className="font-bold lg:text-3xl text-2xl">My-Course</h1>
        <p className="text-muted-foreground flex items-center gap-2">
          Here is the course you enrolled in{" "}
          <span className="text-primary">
            <GraduationCap />
          </span>
        </p>
      </div>
      <div className="flex lg:justify-end justify-center px-4">
        <Select>
          <SelectTrigger className="max-w-3xs w-full rounded-none cursor-pointer">
            <SelectValue placeholder="Filter by Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="progress">In-Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col sm:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {courses.map((data) => (
          <MyCourseCard key={data.course.slug} course={data.course} />
        ))}
      </div>
    </div>
  );
}
