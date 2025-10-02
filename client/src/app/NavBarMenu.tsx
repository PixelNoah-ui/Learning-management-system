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
          <ul className="flex w-full flex-col items-start space-y-6">
            <Link href="/" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border w-full px-6 py-3 transition">
                Home
              </li>
            </Link>
            <Link href="/courses" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border w-full px-6 py-3 transition">
                Courses
              </li>
            </Link>
            <Link href="/mycourse" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border w-full px-6 py-3 transition">
                My course
              </li>
            </Link>
            {session?.user?.role === "admin" && (
              <Link href="/admin" className="w-full" onClick={handleClose}>
                <li className="hover:bg-border w-full px-6 py-3 transition">
                  Admin
                </li>
              </Link>
            )}
            <Link href="/about" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border w-full px-6 py-3 transition">
                About Us
              </li>
            </Link>
            <Link href="/contact" className="w-full" onClick={handleClose}>
              <li className="hover:bg-border w-full px-6 py-3 transition">
                Contact Us
              </li>
            </Link>
          </ul>
          <div className="px-6 py-3">
            {session?.user ? (
              <Button
                className="flex cursor-pointer items-center gap-2 text-red-600 transition-colors duration-200"
                onClick={() => handleLogout}
                variant="link"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-medium">Logout</span>
              </Button>
            ) : (
              <Button
                asChild
                className="bg-primary text-background rounded-full px-4"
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
