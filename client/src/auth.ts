import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { getUser } from "./app/api/getUser";
import { createUser } from "./app/api/createUser";
export const {
  auth,
  handlers: { GET, POST },
  signIn,
  signOut,
} = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],
  callbacks: {
    authorized: ({ auth }) => !!auth?.user,
    async signIn: ({ user }) {
      try {
        const existingUser = await getUser(user.email);
        if (!existingUser)
          await createUser({
            email: user.email,
            name: user.name,
            profileImage: user.image,
          });
        return true;
      } catch (error) {
        return false;
      }
    },
  },
  pages: {
    signIn: "/signup",
  },
});
