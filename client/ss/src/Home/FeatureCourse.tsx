import { Heart, Laptop2, MessageCircle, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function FeatureCourse() {
  return (
    <div className="max-w-7xl mx-auto px-10 py-8 space-y-5">
      <h1 className="text-2xl font-medium md:text-3xl lg:text-4xl">
        Feature Course
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <Link
            href="/course"
            key={i}
            className="border  space-y-3 text-center"
          >
            {/* Course thumbnail */}
            <div className="relative  w-full h-48">
              <Image
                src="/bg.avif"
                alt="Course thumbnail"
                fill
                className=" object-cover"
              />
            </div>

            <div className="px-5 py-6 space-y-2">
              <p className="flex  items-center justify-center gap-2 text-sm text-muted-foreground">
                <Laptop2 className="w-4 h-4" />
                John Snow
              </p>
              <h2 className="text-lg md:text-xl font-semibold">
                Learn JavaScript Full-Course
              </h2>
            </div>

            <div className="flex items-center border px-5 py-4 justify-between text-sm ">
              <div className="flex items-center gap-1.5 ">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-4 text-destructive fill-destructive h-4" />
                  466
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-muted-foreground fill-border" />
                  120
                </div>
              </div>
              <span className="font-medium text-chart-2">Free</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
