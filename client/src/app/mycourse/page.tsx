import CourseCard from "@/components/CourseCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GraduationCap } from "lucide-react";

export default function MyCoursePage() {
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
        {Array.from({ length: 12 }).map((_, index) => (
          <CourseCard key={index} />
        ))}
      </div>
    </div>
  );
}
