// lib/fetchWithAuth.ts

import { auth } from "@/auth";

export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const session = await auth();
  console.log("Session in fetchWithAuth:", session);

  const headers = new Headers(options.headers);

  if (session?.accessToken) {
    headers.set("Authorization", `Bearer ${session?.accessToken}`);
  }

  return fetch(url, { ...options, headers });
}
