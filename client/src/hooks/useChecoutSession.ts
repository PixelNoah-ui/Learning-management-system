"use client";

import { useMutation } from "@tanstack/react-query";
import { checkoutButton } from "@/app/api/stripe";

export function useCheckoutSession(courseId: string, email: string) {
  const mutation = useMutation({
    mutationFn: () => checkoutButton(courseId, email),
  });

  return {
    checkout: mutation.mutate,
    isPending: mutation.isPending,
  };
}
