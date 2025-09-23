"use client";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";
import { BookOpenCheck, TimerIcon } from "lucide-react";
import Image from "next/image";
import { useGetCourse } from "@/hooks/usegetCourse";
import Loading from "./loading";
import { Loader2 } from "lucide-react";
import { useCheckoutSession } from "@/hooks/useChecoutSession";
import { useRouter } from "next/navigation";
export default function PageDetails({
  courseId,
  email,
  isAuthenticated,
}: {
  courseId: string;
  email: string;
  isAuthenticated: boolean;
}) {
  const { data, isLoading } = useGetCourse(courseId);
  const { checkout, isPending } = useCheckoutSession(courseId, email);

  const router = useRouter();
  function handleClick() {
    if (!isAuthenticated) {
      return router.push("/signup");
    }
    checkout();
  }

  if (isLoading) return <Loading />;
  return (
    <div className="max-w-7xl mx-auto px-6 space-y-7 md:px-10 py-12 ">
      <div className="flex flex-col  lg:flex-row gap-8 lg:gap-12 border-b-2 pb-12 ">
        <aside
          className="md:sticky top-20 basis-2/5 sm:self-start w-full   border border-border shadow-lg bg-background"
          style={{ minHeight: "fit-content" }}
        >
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={data?.course?.coverImage || "/coverImage.webp"}
              alt={data?.course?.title || "cover banner"}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4 px-6 py-8">
            <h1 className="text-2xl font-extrabold tracking-tight">
              {data?.course?.title}
            </h1>
            <div className="font-bold text-xl">
              {new Intl.NumberFormat("en-ET", {
                style: "currency",
                currency: "ETB",
                minimumFractionDigits: 2,
              }).format(data?.course?.price || 0)}
            </div>

            <div className="flex items-center text-lg font-medium text-muted-foreground gap-3">
              <TimerIcon className="w-5 h-5" />{" "}
              {data?.course?.videoDetails.duration}
            </div>
            <div className="flex items-center gap-3 text-muted-foregroundfont-medium">
              <BookOpenCheck className="w-5 h-5" /> 12 Lessons
            </div>
            <Button
              onClick={handleClick}
              disabled={isPending}
              className="px-8 py-3 cursor-pointer rounded-full text-background font-bold flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Enrolling...
                </>
              ) : (
                "Enroll Now"
              )}
            </Button>
          </div>
        </aside>

        <main className="flex flex-col space-y-10 basis-3/5 ">
          <section className="space-y-4">
            <h2 className="font-bold text-3xl t lg:text-4xl tracking-wide">
              Course Description
            </h2>
            <p className="text-lg max-w-prose  leading-relaxed text-muted-foreground">
              {data?.course?.description}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              Prerequisites
            </h2>
            <div className="space-y-3 text-base text-muted-foreground leading-relaxed">
              {data?.course?.requirements.map((requirement, index) => (
                <p key={index}>{requirement}</p>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              What You’ll Achieve by the End
            </h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 text-base">
              {data?.course?.whatYouWillLearn.map((outCome, index) => (
                <li key={index}>{outCome}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
      <div className="space-y-5">
        <h1 className="font-medium text-2xl md:text-3xl ">Related course</h1>
        <div className="flex flex-col sm:grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data?.relatedCourse?.map((relatedCourse) => (
            <CourseCard course={relatedCourse} key={relatedCourse.slug} />
          ))}
        </div>
      </div>
    </div>
  );
}
