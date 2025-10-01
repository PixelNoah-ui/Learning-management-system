import { toast } from "react-hot-toast";

export async function checkoutButton(courseId: string, email: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/payments/initialize/${courseId}?email=${email}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    },
  );

  const result = await response.json();

  if (!response.ok) {
    toast.error(result.message || "Payment initialization failed");

    return;
  }

  if (result?.data?.checkout_url) {
    window.location.href = result.data.checkout_url;
    return;
  } else {
    toast.error(result || "Something went Wrong");
    console.error("Chapa checkout URL missing", result);
    throw new Error("Checkout URL missing");
  }
}
