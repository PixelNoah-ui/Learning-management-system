import { Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signInAction } from "@/lib/actions";

export default function SignUp() {
  return (
    <div className="h-screen flex items-center justify-center  px-4">
      <div className="max-w-md w-full bg-background shadow-xl p-8 space-y-6 border">
        <h1 className="text-3xl font-bold text-center text-primary">
          Log in to Access
        </h1>
        <div className="flex justify-center">
          <div className="relative w-32 h-22">
            <Image
              src="/logo.svg"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
        <p className="text-center text-gray-500">
          Choose a provider to continue
        </p>

        <div className="space-y-4">
          <form action={signInAction}>
            <input type="hidden" name="provider" value="google" />
            <Button className="w-full rounded-none cursor-pointer flex items-center justify-center gap-3  py-5 bg-background border border-border px-2 shadow-sm hover:bg-border/10 transition-all duration-200">
              <Image
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                width={24}
                height={24}
              />
              <span className="text-muted-foreground font-medium">
                Continue with Google
              </span>
            </Button>
          </form>
          <form action={signInAction}>
            <input type="hidden" name="provider" value="github" />
            <Button className="w-full flex items-center justify-center gap-3 px-4  bg-foreground text-background cursor-pointer rounded-none py-5 shadow-md hover:bg-gray-800 transition-all duration-200">
              <Github className="w-5 h-5" />
              <span className="font-medium">Continue with GitHub</span>
            </Button>
          </form>
        </div>

        <p className="text-xs text-center text-gray-500">
          By logging in, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-gray-700">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-gray-700">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
