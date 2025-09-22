import { auth } from "@/auth";
import PageDetails from "./pageDetails";

interface pageProps {
  params: Promise<{ courseId: string }>;
}
export default async function Page({ params }: pageProps) {
  const { courseId } = await params;
  const session = await auth();
  const isAiuthenticated = !!session?.user;

  return (
    <PageDetails
      courseId={courseId}
      email={session?.user.email || ""}
      isAiuthenticated={isAiuthenticated}
    />
  );
}
