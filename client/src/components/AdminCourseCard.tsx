import { Laptop2, MoreVertical, Pencil, Timer, Trash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { courseType } from "@/type/courseType";

type AdminCourseCardProps = {
  course: courseType;
};
export default function AdminCourseCard({ course }: AdminCourseCardProps) {
  return (
    <div className="border space-y-3 text-center">
      <div className="relative aspect-[16/9] w-full">
        <Link href={`/course/${course._id}`}>
          <Image
            src={course.coverImage}
            alt={course.title}
            fill
            className="object-cover"
          />
        </Link>
      </div>

      <Link
        href={`/course/${course._id}`}
        className="block px-5 py-6 space-y-2 relative"
      >
        <div className="absolute z-10 top-1 right-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <MoreVertical className="cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="flex items-center cursor-pointer gap-2">
                <Pencil />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center cursor-pointer gap-2">
                <Trash />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Laptop2 className="w-4 h-4" />
          {course.instructor.name}
        </p>
        <h2 className=" font-semibold">{course.title}</h2>
      </Link>

      <div className="flex items-center border px-5 py-4 justify-between text-sm">
        <div className="flex items-center gap-1.5 text-[16px]">
          <Timer />
          {course.videoDetails.duration}
        </div>
        <span className="font-bold text-chart-2">
          {new Intl.NumberFormat("en-ET", {
            style: "currency",
            currency: "ETB",
          }).format(course.price)}
        </span>
      </div>
    </div>
  );
}
