"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function UnauthorizedPage() {
  const router = useRouter();
  return (
    <div className="flex flex-col space-y-6 bg-border items-center justify-center h-screen">
      <h1 className="text-2xl font-bold text-destructive">
        403 - You are not authorized to view this page
      </h1>
      <div className="flex gap-2">
        <Button
          onClick={() => router.back()}
          className="rounded-none cursor-pointer px-12"
        >
          Go Back
        </Button>
        <Button
          className="rounded-none cursor-pointer px-12"
          variant="secondary"
          onClick={() => router.push("/")}
        >
          Go Home
        </Button>
      </div>
    </div>
  );
}
