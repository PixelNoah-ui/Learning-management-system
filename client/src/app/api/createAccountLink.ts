interface CreateAccountLinkProps {
  userId: string;
  provider: "google" | "github";
  providerAccountId: string;
}
export async function createAccountLink(provider: CreateAccountLinkProps) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/user/account`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(provider),
    }
  );

  if (!response.ok) {
    return null;
  }

  const result = await response.json();
  return result;
}
