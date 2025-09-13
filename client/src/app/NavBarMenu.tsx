"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LogOut, MenuIcon } from "lucide-react";
import Link from "next/link";
import { logoutAction } from "@/lib/actions";
interface NavBarMenuProps {
  session: {
    user?: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: string; // if you use custom role
    };
    expires?: string;
  } | null;
}
export default function NavBarMenu({ session }: NavBarMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);
  function handleLogout() {
    logoutAction();
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger className="cursor-pointer">
        <MenuIcon />
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[450px]">
        <SheetHeader className="border-b">
          <SheetTitle className="text-2xl font-medium" asChild>
            <Link href="/" onClick={handleClose}>
              Pixel<span className="text-primary">Noah</span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <div className="flex flex-col items-start space-y-9">
          <ul className="flex items-start w-full flex-col space-y-6">
            <Link href="/" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border px-6 py-3 transition w-full">
                Home
              </li>
            </Link>
            <Link href="/courses" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border px-6 py-3 transition w-full">
                Courses
              </li>
            </Link>
            <Link href="/mycourse" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border px-6 py-3 transition w-full">
                My course
              </li>
            </Link>
            {session?.user?.role === "admin" && (
              <Link href="/admin" className="w-full" onClick={handleClose}>
                <li className="hover:bg-border px-6 py-3 transition w-full">
                  Admin-dashboard
                </li>
              </Link>
            )}
            <Link href="/about" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border px-6 py-3 transition w-full">
                About Us
              </li>
            </Link>
            <Link href="/contact" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border w-full px-6 py-3 transition ">
                Contact Us
              </li>
            </Link>
          </ul>
          <div className="px-6 py-3">
            {session?.user ? (
              <div
                className="flex items-center gap-2   text-red-600 cursor-pointer transition-colors duration-200"
                onClick={() => handleLogout}
              >
                <LogOut className="w-4 h-4" />
                <span className="font-medium">Logout</span>
              </div>
            ) : (
              <Button
                asChild
                className="px-4 rounded-full bg-primary text-background"
              >
                <Link href="/signup">Signup</Link>
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
