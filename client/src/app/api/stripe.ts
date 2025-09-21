import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export async function checkoutButton(courseId: string, email: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/enroll/create-checkout-session/${courseId}?email=${email}`
  );
  const data = await response.json();
  const stripe = await stripePromise;
  console.log("Redirecting to checkout with session ID:", data);
  stripe?.redirectToCheckout({ sessionId: data.session.id });
  return response.json();
}
