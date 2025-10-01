// lib/fetchWithAuth.ts

import { auth } from "@/auth";

export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const session = await auth();

  const headers = new Headers(options.headers);

  if (session?.user.email) {
    headers.set("Authorization", `Bearer ${session?.user.email}`);
  }

  return fetch(url, { ...options, headers });
}
