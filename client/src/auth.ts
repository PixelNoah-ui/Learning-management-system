import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { getUser } from "./app/api/getUser";
import { createUser } from "./app/api/createUser";
import { getAccountLinked } from "./app/api/getAccountLink";
import { createAccountLink } from "./app/api/createAccountLink";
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
  session: {
    strategy: "jwt",
  },
  callbacks: {
    authorized: ({ auth }) => {
      return !!auth?.user;
    },
    async signIn({ user, account }) {
      try {
        if (!user.name || !user.email || !account) {
          console.log("something wrong");
          return false;
        }
        let existingUser = await getUser(user.email);
        if (account.provider !== "google" && account.provider !== "github") {
          console.error("Unsupported provider:", account.provider);
          return false;
        }

        if (!existingUser) {
          const createdUser = await createUser({
            name: user.name,
            email: user.email,
            profileImage: user.image ?? "",
          });
          existingUser = createdUser;
        }
        const linkedAccount = await getAccountLinked({
          provider: account?.provider,
          providerAccountId: account?.providerAccountId,
        });

        if (!linkedAccount) {
          await createAccountLink({
            userId: existingUser._id,
            provider: account.provider,
            providerAccountId: account.providerAccountId,
          });
        }
        return true;
      } catch (error) {
        console.error("Error during sign-in:", error);
        return false;
      }
    },
    jwt({ account, token }) {
      console.log("Account", account);
      if (account && account.id_token) {
        return { ...token, accessToken: account.id_token };
      }
      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken;
      const data = await getUser(session.user.email);
      if (data) {
        session.user.id = data._id;
        session.user.role = data.role;
      }
      return session;
    },
  },
  pages: {
    signIn: "/signup",
  },
});
