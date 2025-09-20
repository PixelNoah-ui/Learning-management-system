import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-10 flex flex-col items-center justify-center min-h-screen">
      <div>
        <h1 className="text-3xl font-bold mb-4">Enrollment Successful!</h1>
        <p className="text-lg">
          Thank you for enrolling in the course. You can now access your course
          materials in the My Courses section.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button className="rounded-none px-6" asChild>
          <Link href="/mycourses">Go to My Courses</Link>
        </Button>
        <Button className="rounded-none px-6" asChild>
          <Link href="/courses">Browse More Courses</Link>
        </Button>
      </div>
    </div>
  );
}
