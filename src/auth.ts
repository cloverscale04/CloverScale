import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import {
  fetchUserProfile,
  upsertOAuthUser,
  type UserRole,
} from "@/lib/backend/accountClient";

const isProd = process.env.NODE_ENV === "production";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID ?? "",
      clientSecret: process.env.AUTH_GOOGLE_SECRET ?? "",
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  cookies: {
    sessionToken: {
      name: isProd ? "__Secure-authjs.session-token" : "authjs.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: isProd,
      },
    },
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google" || !user.email) {
        return false;
      }

      const record = await upsertOAuthUser({
        email: user.email,
        name: user.name,
        image: user.image,
        providerAccountId: account.providerAccountId,
      });

      user.id = record.id;
      user.role = record.role;
      return true;
    },

    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id ?? token.sub;
        token.role = (user.role ?? "client") as UserRole;
      } else if (token.sub && token.email) {
        // Refresh trusted role from server-side backend when available
        const profile = await fetchUserProfile(token.sub, token.email);
        if (profile.configured && profile.data) {
          token.role = profile.data.role;
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as UserRole | undefined) ?? "client";
      }
      return session;
    },
  },
});
