import { courseType } from "@/type/courseType";
import { Laptop2, Timer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface pageProps {
  course: courseType;
}

export default function MyCourseCard({ course }: pageProps) {
  return (
    <Link
      href={`/mycourse/${course?._id}`}
      className="border space-y-3 text-center hover:shadow-lg transition-shadow duration-300  overflow-hidden"
    >
      <div className="relative aspect-[16/9] w-full h-auto overflow-hidden">
        <Image
          src={course?.coverImage || "/coverImage.webp"}
          alt={course?.title || "cover banner"}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      <div className="px-5 py-6 space-y-2">
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Laptop2 className="w-4 h-4" />
          {course?.instructor.name}
        </p>
        <h2 className="text-lg md:text-xl font-semibold">{course?.title}</h2>
      </div>

      <div className="flex items-center border-t px-5 py-4 justify-between text-sm">
        <div className="flex items-center gap-3">
          <Timer />
          <span>{course?.videoDetails.duration}</span>
        </div>
        <span className="font-bold text-chart-2">
          {new Intl.NumberFormat("en-ET", {
            style: "currency",
            currency: "ETB",
          }).format(course?.price)}
        </span>
      </div>
    </Link>
  );
}
