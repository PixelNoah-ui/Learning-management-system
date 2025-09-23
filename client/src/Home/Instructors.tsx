import { getTopInstructor } from "@/app/api/getTopInstructor";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function Instructors() {
  const instructors = await getTopInstructor();
  if (!instructors.length) return;
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-10">
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-bold md:text-3xl lg:text-4xl">
          Meet Our <span className="text-primary">Expert Instructor</span>
        </h1>
        <p className="text-muted-foreground mx-auto max-w-xl">
          Learn from industry leaders with years of teaching experience.
        </p>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        {instructors.map((instructor) => (
          <div key={instructor._id} className="border hover:shadow-lg">
            <div className="relative aspect-[16/16] w-full">
              <Image
                src={instructor.profileImage}
                className="object-cover"
                alt={instructor.name}
                fill
              />
            </div>
            <div className="space-y-2 px-5 py-5 text-center">
              <h1 className="text-xl font-bold">{instructor.name}</h1>
              <p className="text-muted-foreground text-sm">
                {instructor.specialty}
              </p>
              <div className="mt-7 flex items-center justify-center gap-5">
                {instructor.socialMedia.facebook && (
                  <Link
                    href={instructor.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:border-sidebar-primary flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-md transition-colors"
                  >
                    <Facebook size={20} />
                  </Link>
                )}
                {instructor.socialMedia.linkedin && (
                  <Link
                    href={instructor.socialMedia.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:border-sidebar-primary flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-md transition-colors"
                  >
                    <Linkedin size={20} />
                  </Link>
                )}
                {instructor.socialMedia.twitter && (
                  <Link
                    href={instructor.socialMedia.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:border-sidebar-primary flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-md transition-colors"
                  >
                    <Twitter size={20} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
