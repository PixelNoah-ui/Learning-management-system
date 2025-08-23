import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import NavBarMenu from "./NavBarMenu";

export default function NavBar() {
  return (
    <nav className="sticky  top-0 z-50 w-full px-8 py-3 bg-background ">
      <div className="max-w-7xl mx-auto flex items-center gap-5 justify-between">
        <div className="flex items-center gap-2">
          <div className="relative h-12 w-12">
            <Image src="/Logo.png" fill className="w-full h-full" alt="Logo" />
          </div>
          <div className="text-2xl font-medium">
            Pixel<span className="text-primary">Noah</span>
          </div>
        </div>
        <div className=" hidden md:flex items-center gap-4">
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about-us">About Us</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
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
