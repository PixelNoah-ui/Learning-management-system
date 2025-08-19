import {
  Heart,
  Laptop2,
  MessageCircle,
  MoreVertical,
  Pencil,
  Trash,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export default function AdminCourseCard() {
  return (
    <div className="border space-y-3 text-center">
      <div className="relative w-full h-48">
        <Link href="/course">
          <Image
            src="/bg.avif"
            alt="Course thumbnail"
            fill
            className="object-cover"
          />
        </Link>

        <div className="absolute z-10 top-1 right-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <MoreVertical className="cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="flex items-center cursor-pointer gap-2">
                <Pencil />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center cursor-pointer gap-2">
                <Trash />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Link href="/course" className="block px-5 py-6 space-y-2">
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Laptop2 className="w-4 h-4" />
          John Snow
        </p>
        <h2 className="text-lg md:text-xl font-semibold">
          Learn JavaScript Full-Course
        </h2>
      </Link>

      <div className="flex items-center border px-5 py-4 justify-between text-sm">
        <div className="flex items-center gap-1.5">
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
    </div>
  );
}
