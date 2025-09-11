import { toast } from "sonner";

interface UserProps {
  name: string;
  email: string;
  profileImage?: string;
}
export async function createUser(data: UserProps) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/user/signup`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  if (!response.ok) {
    const errorData = await response.json();
    toast.error(errorData.message || "Something wrong");
  }

  const result = await response.json();
  toast.success(result.message || "you have successfully signup");
}
