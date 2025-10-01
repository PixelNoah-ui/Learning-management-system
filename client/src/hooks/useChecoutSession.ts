"use client";

import { checkoutButton } from "@/app/api/chapa";
import { useMutation } from "@tanstack/react-query";

export function useCheckoutSession(courseId: string, email: string) {
  const mutation = useMutation({
    mutationFn: () => checkoutButton(courseId, email),
  });

  return {
    checkout: mutation.mutate,
    isPending: mutation.isPending,
  };
}
