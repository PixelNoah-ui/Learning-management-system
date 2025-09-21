import { auth } from "@/auth";
import PageDetails from "./pageDetails";

interface pageProps {
  params: Promise<{ courseId: string }>;
}
export default async function Page({ params }: pageProps) {
  const { courseId } = await params;
  const session = await auth();
  if (!session?.user.email) return;

  return <PageDetails courseId={courseId} email={session?.user.email} />;
}
