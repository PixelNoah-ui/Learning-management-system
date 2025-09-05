import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import NavBarMenu from "./NavBarMenu";

export default function NavBar() {
  return (
    <nav className=" sticky  top-0 z-30 w-full px-8 py-3 spc bg-background shadow-md">
      <div className="max-w-7xl mx-auto flex items-center gap-5 justify-between">
        <div className="flex items-center gap-2">
          <div className="relative h-12 w-12">
            <Image src="/Logo.png" fill className="w-full h-full" alt="Logo" />
          </div>
          <Link href="/" className="text-2xl font-medium">
            Pixel<span className="text-primary">Noah</span>
          </Link>
        </div>
        <div className=" hidden md:flex items-center gap-4">
          <ul className="flex items-center gap-6">
            <li className="relative group">
              <Link href="/" className="inline-block md:text-sm lg:text-base">
                Home
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li className="relative group">
              <Link href="/courses" className="md:text-sm lg:text-base">
                Courses
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li className="relative group">
              <Link href="/mycourse" className="md:text-sm lg:text-base">
                My Course
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li className="relative group">
              <Link href="/admin" className="md:text-sm lg:text-base">
                Admin-dashboard
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li className="relative group">
              <Link href="/about " className="md:text-sm lg:text-base">
                About Us{" "}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li className="relative group">
              <Link href="/contact" className="md:text-sm lg:text-base">
                Contact Us{" "}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          </ul>
          <div>
            <Button
              asChild
              variant="ghost"
              className="bg-primary text-background px-5 rounded-full "
            >
              <Link href="/signup">Signup</Link>
            </Button>
          </div>
        </div>

        <div className="md:hidden">
          {" "}
          <NavBarMenu />
        </div>
      </div>
    </nav>
  );
}
