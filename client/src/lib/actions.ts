"use server";
import { signIn } from "@/auth";

export async function signInAction(formData: FormData) {
  const provider = formData.get("provider") as string;
  if (!provider) {
    return;
  }
  await signIn(provider, { redirectTo: "/" });
}
