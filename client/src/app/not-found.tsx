"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <main className="max-w-7xl mx-auto space-y-3 flex flex-col items-center justify-center px-5 py-12 h-[60vh]">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p>Oops! The page you are looking for doesn’t exist.</p>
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
    </main>
  );
}
