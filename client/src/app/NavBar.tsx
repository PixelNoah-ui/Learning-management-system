import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import NavBarMenu from "./NavBarMenu";
import { auth } from "@/auth";
import ProfileDownMenu from "@/components/ProfileDownMenu";

export default async function NavBar() {
  const session = await auth();
  console.log(session?.user);
  return (
    <nav className="spc bg-background sticky top-0 z-30 w-full px-8 py-3 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <div className="flex items-center gap-2">
          <Link href="/" className="relative h-12 w-12">
            <Image src="/Logo.png" fill className="h-full w-full" alt="Logo" />
          </Link>
          <Link href="/" className="text-2xl font-medium">
            Pixel<span className="text-primary">Noah</span>
          </Link>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <ul className="flex items-center gap-6">
            <Link href="/" className="inline-block md:text-sm lg:text-base">
              <li className="group relative">
                Home
                <span className="bg-primary absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
            <Link href="/courses" className="md:text-sm lg:text-base">
              <li className="group relative">
                Courses
                <span className="bg-primary absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
            <Link href="/mycourse" className="md:text-sm lg:text-base">
              <li className="group relative">
                My Course
                <span className="bg-primary absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>

            {session?.user.role === "admin" && (
              <Link href="/admin" className="md:text-sm lg:text-base">
                <li className="group relative">
                  Admin
                  <span className="bg-primary absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"></span>
                </li>
              </Link>
            )}

            <Link href="/about " className="md:text-sm lg:text-base">
              <li className="group relative">
                About Us{" "}
                <span className="bg-primary absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
            <Link href="/contact" className="md:text-sm lg:text-base">
              <li className="group relative">
                Contact Us{" "}
                <span className="bg-primary absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
          </ul>
          <div>
            {session && session.user ? (
              <ProfileDownMenu session={session} />
            ) : (
              <Button
                asChild
                variant="ghost"
                className="bg-primary text-background rounded-full px-5"
              >
                <Link href="/signup">Signup</Link>
              </Button>
            )}
          </div>
        </div>

        <div className="md:hidden">
          <NavBarMenu session={session} />
        </div>
      </div>
    </nav>
  );
}
