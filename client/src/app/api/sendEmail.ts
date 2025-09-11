import { ContactFormValues } from "@/app/contact/page";

export default async function sendEmail(formData: ContactFormValues) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  if (!res.ok) {
    throw new Error("Failed to send Error");
  }
}
