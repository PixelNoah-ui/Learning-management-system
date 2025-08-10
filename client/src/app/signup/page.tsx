"use client";

import { Button } from "@/components/ui/button";
import { Github, Facebook } from "lucide-react";
import Image from "next/image";

export default function SignIn() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-border px-4">
      <div className="bg-background  space-y-3 rounded-2xl shadow-md w-full max-w-md p-8 text-center">
        <div className=" flex justify-center">
          <div className="w-12 h-12 bg-border rounded-full flex items-center justify-center overflow-hidden">
            <Image
              src="/logo.png"
              alt="PixelNoah Logo"
              width={48}
              height={48}
            />
          </div>
        </div>

        <h2 className="text-xl font-semibold">Sign in to PixelNoah</h2>
        <p className=" text-sm mt-1">
          Welcome back! Please sign up to continue
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <button className="p-3 border rounded-lg hover:bg-border cursor-pointer">
            <Image
              src="/google.png"
              alt="google"
              height={20}
              width={20}
              className="fill-border"
            />
          </button>
          <button className="p-3 border rounded-lg hover:bg-border cursor-pointer">
            <Facebook size={20} />
          </button>
          <button className="p-3 border rounded-lg hover:bg-border cursor-pointer">
            <Github size={20} />
          </button>
        </div>

        <div className="flex items-center my-3">
          <hr className="flex-grow border-border" />
          <span className="px-2 text-muted-foreground text-sm">or</span>
          <hr className="flex-grow border-border" />
        </div>

        <div className="text-left">
          <label className="block text-sm font-medium text-muted-foreground">
            Email address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>

        <Button className="rounded-none w-full cursor-pointer shadow">
          Continue
        </Button>
      </div>
    </div>
  );
}
