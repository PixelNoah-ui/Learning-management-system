export async function getUser(email: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/user?email=${encodeURIComponent(email)}`
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
}
