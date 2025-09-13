"use server";
import { signIn, signOut } from "@/auth";

export async function signInAction(formData: FormData) {
  const provider = formData.get("provider") as string;
  if (!provider) {
    return;
  }
  await signIn(provider, { redirectTo: "/" });
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
