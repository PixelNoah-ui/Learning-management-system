import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CallToAction() {
  const session = await auth();
  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <div className="text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Start Your{" "}
          <span className="text-primary">Learning Journey Today</span>
        </h2>
        <p className="text-muted-foreground mx-auto mb-6 max-w-2xl text-lg">
          Join thousands of learners who are upskilling with our courses. Enroll
          now and take the next step toward your future.
        </p>
      </div>
      <div className="flex justify-center gap-4">
        <Button variant="outline" asChild className="rounded-none px-5">
          <Link href="/courses">Browse Courses</Link>
        </Button>
        {!session?.user && (
          <Button asChild className="rounded-none px-5">
            <Link href="/signup"> Get Started</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
