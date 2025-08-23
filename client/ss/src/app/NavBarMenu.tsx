import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MenuIcon } from "lucide-react";
import Link from "next/link";

export default function NavBarMenu() {
  return (
    <Sheet>
      <SheetTrigger>
        <MenuIcon />
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:[450px]">
        <SheetHeader className="border-b">
          <SheetTitle className="text-2xl font-medium">
            Pixel<span className="text-primary">Noah</span>
          </SheetTitle>
        </SheetHeader>
        <div className="flex   flex-col items-start space-y-9">
          <ul className="flex items-center w-full flex-col space-y-6">
            <li className="hover:bg-border  px-6 py-3 transition w-full">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:bg-border px-6 py-3 transition w-full">
              <Link href="/About-us">About Us</Link>
            </li>
            <li className="hover:bg-border px-6 py-3 transition w-full">
              <Link href="/contct-us">Contact Us</Link>
            </li>
          </ul>
          <div className="px-6 py-3 ">
            <Button
              asChild
              className="px-4 rounded-full bg-primary text-background"
            >
              <Link href="/signup">Signup</Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
