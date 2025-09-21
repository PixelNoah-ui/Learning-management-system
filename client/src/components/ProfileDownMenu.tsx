"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logoutAction } from "@/lib/actions";
import { LogOut } from "lucide-react";
import Image from "next/image";
type sessionType = {
  session: {
    user?: {
      email?: string | null;
      name?: string | null;
      image?: string | null;
    };
  } | null;
};
export default function ProfileDownMenu({ session }: sessionType) {
  if (!session?.user || !session.user.email || !session.user.image) {
    return null;
  }

  function handleLogout() {
    logoutAction();
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2">
        {session.user.image ? (
          <Image
            src={session.user.image || "/profile.png"}
            alt={session.user.name || "profile"}
            width={36}
            height={36}
            className="rounded-full object-cover border-2 border-border"
          />
        ) : (
          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-primary text-white font-bold">
            {session.user.name?.charAt(0).toUpperCase() || "U"}
          </div>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent className="rounded-none">
        <DropdownMenuItem className="font-medium">
          {session.user.name || "User"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="flex items-center gap-2 w-full text-left"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
