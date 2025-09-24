import { courseType } from "@/type/courseType";
import { Laptop2, Timer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface pageProps {
  course: courseType;
}

export default function CourseCard({ course }: pageProps) {
  return (
    <Link
      href={`/course/${course?._id}`}
      className="space-y-3 overflow-hidden border text-center transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[16/9] h-auto w-full overflow-hidden">
        <Image
          src={course?.coverImage || "/coverImage.webp"}
          alt={course?.title || "cover banner"}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      <div className="space-y-2 px-5 py-6">
        <p className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
          <Laptop2 className="h-4 w-4" />
          {course?.instructor.name}
        </p>
        <h2 className="text-lg font-semibold md:text-xl">{course?.title}</h2>
      </div>

      <div className="flex items-center justify-between border-t px-5 py-4 text-sm">
        <div className="flex items-center gap-3">
          <Timer />
          <span>{course?.videoDetails.duration}</span>
        </div>
        <span className="text-chart-2 font-bold">
          {new Intl.NumberFormat("en-ET", {
            style: "currency",
            currency: "ETB",
          }).format(course?.price)}
        </span>
      </div>
    </Link>
  );
}
