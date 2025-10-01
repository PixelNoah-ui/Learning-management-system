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
      <div className="mx-auto flex h-[60vh] max-w-3xl flex-col items-center justify-center space-y-4 text-center">
        <BookOpen className="text-muted-foreground h-16 w-16" />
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
    <div className="mx-auto max-w-7xl space-y-7 px-4 py-8">
      <div className="flex flex-col items-center">
        <h1 className="text-2xl font-bold lg:text-3xl">My-Course</h1>
        <p className="text-muted-foreground flex items-center gap-2">
          Here is the course you enrolled in{" "}
          <span className="text-primary">
            <GraduationCap />
          </span>
        </p>
      </div>
      <div className="flex justify-center px-4 lg:justify-end">
        <Select>
          <SelectTrigger className="w-full max-w-3xs cursor-pointer rounded-none">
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

      <div className="flex grid-cols-1 flex-col gap-4 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        {courses.map((data) => (
          <MyCourseCard key={data.course.slug} course={data.course} />
        ))}
      </div>
    </div>
  );
}
