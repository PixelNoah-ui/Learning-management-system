"use client";
import AdminCourseCard from "@/components/AdminCourseCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getCourse } from "../api/getCourse";
import { courseType } from "@/type/courseType";
import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

export default function SuccessPage() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [course, setCourse] = useState<courseType>();

  useEffect(() => {
    async function fetchCourse() {
      const data = await getCourse("689b4c95c7bcaf26ac5e9eb1");
      setCourse(data.course);
    }
    fetchCourse();

    const timer = setTimeout(() => setShowConfetti(false), 9000);
    return () => clearTimeout(timer);
  }, []);

  if (!course) return <SuccessPageSkeleton />;
  return (
    <div className="max-w-7xl space-y-10 mx-auto px-5  flex flex-col items-center py-10">
      {showConfetti && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="space-y-3 text-center"
      >
        <div className="text-3xl md:text-4xl lg:text-5xl font-bold ">
          🎉 Congratulations! 🎉
        </div>
        <div className="text-muted-foreground">
          Your course <strong>{course.title}</strong> is now live 🚀
        </div>
      </motion.div>
      <div className="scroll-py-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <Button asChild className="px-6 rounded-none">
            <Link href="/admin">Go to Admin Dashboard</Link>
          </Button>
          <Button asChild className="px-6 rounded-none">
            <Link href={`/course/${course._id}`}>View Course</Link>
          </Button>
        </div>
      </div>
      <div className="w-full max-w-md">
        <AdminCourseCard course={course} />
      </div>
    </div>
  );
}

function SuccessPageSkeleton() {
  return (
    <div className="max-w-7xl space-y-10 mx-auto px-5 flex flex-col items-center py-10">
      {/* Title Skeleton */}
      <div className="space-y-3 text-center w-full max-w-2xl">
        <Skeleton className="h-10 md:h-12 lg:h-14 w-3/4 mx-auto" />
        <Skeleton className="h-6 w-1/2 mx-auto" />
      </div>

      {/* Buttons Skeleton */}
      <div className="flex items-center gap-2 flex-wrap">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-10 w-40" />
      </div>

      {/* Card Skeleton */}
      <div className="w-full max-w-md mt-6">
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    </div>
  );
}
