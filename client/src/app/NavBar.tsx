import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import NavBarMenu from "./NavBarMenu";
import { auth } from "@/auth";
import ProfileDownMenu from "@/components/ProfileDownMenu";

export default async function NavBar() {
  const session = await auth();
  return (
    <nav className=" sticky  top-0 z-30 w-full px-8 py-3 spc bg-background shadow-md">
      <div className="max-w-7xl mx-auto flex items-center gap-5 justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="relative h-12 w-12">
            <Image src="/Logo.png" fill className="w-full h-full" alt="Logo" />
          </Link>
          <Link href="/" className="text-2xl font-medium">
            Pixel<span className="text-primary">Noah</span>
          </Link>
        </div>
        <div className=" hidden md:flex items-center gap-4">
          <ul className="flex items-center gap-6">
            <Link href="/" className="inline-block md:text-sm lg:text-base">
              <li className="relative group">
                Home
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
            <Link href="/courses" className="md:text-sm lg:text-base">
              <li className="relative group">
                Courses
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
            <Link href="/mycourse" className="md:text-sm lg:text-base">
              <li className="relative group">
                My Course
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>

            {session?.user.role === "admin" && (
              <Link href="/admin" className="md:text-sm lg:text-base">
                <li className="relative group">
                  Admin-dashboard
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                </li>
              </Link>
            )}

            <Link href="/about " className="md:text-sm lg:text-base">
              <li className="relative group">
                About Us{" "}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
            <Link href="/contact" className="md:text-sm lg:text-base">
              <li className="relative group">
                Contact Us{" "}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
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
                className="bg-primary text-background px-5 rounded-full "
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
