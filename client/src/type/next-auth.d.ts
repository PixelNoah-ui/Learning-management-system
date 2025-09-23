import NextAuth, { DefaultSession, JWT } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string; // optional
      role?: string;
      accessToken?: string;
    } & DefaultSession["user"];
    accessToken?: JWT;
  }
}
export default NextAuth;
