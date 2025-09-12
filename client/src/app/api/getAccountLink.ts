interface AccountProps {
  provider: "google" | "github";
  providerAccountId: string;
}
export async function getAccountLinked(data: AccountProps) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/user/account?data=${data}`
  );

  if (!response.ok) {
    return null;
  }
  const result = await response.json();
  return result;
}
