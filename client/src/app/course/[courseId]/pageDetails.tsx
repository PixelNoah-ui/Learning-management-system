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
    <div className="mx-auto max-w-7xl space-y-7 px-6 py-12 md:px-10">
      <div className="flex flex-col gap-8 border-b-2 pb-12 lg:flex-row lg:gap-12">
        <aside
          className="border-border bg-background top-20 w-full basis-2/5 border shadow-lg sm:self-start md:sticky"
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
            <div className="text-xl font-bold">
              {new Intl.NumberFormat("en-ET", {
                style: "currency",
                currency: "ETB",
                minimumFractionDigits: 2,
              }).format(data?.course?.price || 0)}
            </div>

            <div className="text-muted-foreground flex items-center gap-3 text-lg font-medium">
              <TimerIcon className="h-5 w-5" />{" "}
              {data?.course?.videoDetails.duration}
            </div>
            <div className="text-muted-foregroundfont-medium flex items-center gap-3">
              <BookOpenCheck className="h-5 w-5" /> 12 Lessons
            </div>
            <Button
              onClick={handleClick}
              disabled={isPending}
              className="text-background flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3 font-bold"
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

        <main className="flex basis-3/5 flex-col space-y-10">
          <section className="space-y-4">
            <h2 className="t text-3xl font-bold tracking-wide lg:text-4xl">
              Course Description
            </h2>
            <p className="text-muted-foreground max-w-prose text-lg leading-relaxed">
              {data?.course?.description}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold tracking-wide lg:text-4xl">
              Prerequisites
            </h2>
            <div className="text-muted-foreground space-y-3 text-base leading-relaxed">
              {data?.course?.requirements.map((requirement, index) => (
                <p key={index}>{requirement}</p>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold tracking-wide lg:text-4xl">
              What You’ll Achieve by the End
            </h2>
            <ul className="text-muted-foreground list-inside list-disc space-y-2 text-base">
              {data?.course?.whatYouWillLearn.map((outCome, index) => (
                <li key={index}>{outCome}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
      {data?.relatedCourse && (
        <div className="space-y-5">
          <h1 className="text-2xl font-medium md:text-3xl">Related course</h1>
          <div className="flex grid-cols-1 flex-col gap-4 sm:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data?.relatedCourse?.map((relatedCourse) => (
              <CourseCard course={relatedCourse} key={relatedCourse.slug} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
