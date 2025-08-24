import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 flex flex-col md:flex-row gap-8 lg:gap-12">
      <aside className="md:sticky top-20 basis-2/5 w-full self-start border border-gray-200 shadow-lg bg-white">
        <div className="relative h-72 w-full overflow-hidden">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="space-y-4 px-6 py-8">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-5 w-1/4" />
          <Skeleton className="h-10 w-full rounded-full" />
        </div>
      </aside>

      <main className="flex flex-col space-y-10 w-full basis-3/5">
        {Array.from({ length: 5 }).map((_, i) => (
          <section className="space-y-4" key={i}>
            <Skeleton className="h-8 w-2/3" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
