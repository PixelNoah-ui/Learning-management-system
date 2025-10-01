import type { Metadata } from "next";
import { Tinos } from "next/font/google";
import "./globals.css";
import NavBar from "./NavBar";
import Footer from "./Footer";
import Providers from "./Provider";
import { Toaster } from "react-hot-toast";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LMS Academy – Learn Anything, Anytime",
    template: "%s |LMS Academy",
  },
  description:
    "LMS Academy is your all-in-one learning platform offering high-quality courses in web development, design, business, and more. Learn at your own pace, from anywhere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={tinos.className}>
        <Providers>
          <NavBar />
          {children}
          <Footer />
        </Providers>
        <Toaster position="top-center" reverseOrder={false} />
      </body>
    </html>
  );
}
