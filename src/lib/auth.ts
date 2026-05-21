// src/lib/auth.ts
import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import {
  getCurrentDirectusUser,
  getDirectusRoleName,
  loginWithDirectus,
} from "@/lib/directus-auth";

export const authConfig: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      name: "Email и пароль",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Пароль", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const email = String(credentials.email).trim().toLowerCase();
          const password = String(credentials.password);
          const accessToken = await loginWithDirectus(email, password);
          const user = await getCurrentDirectusUser(accessToken, email);

          return {
            id: user.id,
            email: user.email ?? null,
            name: `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() || null,
            role: getDirectusRoleName(user.role),
            emailVerified: user.status === "active" ? new Date() : null,
          };
        } catch (error) {
          console.error("Directus authorize failed", error);
          return null;
        }
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  session: { strategy: "jwt" },

  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET ?? "dev-secret-not-for-prod",

  trustHost: true,

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.emailVerified = user.emailVerified;
      }
      return token;
    },

    async session({ session, token }) {
      // TS теперь должен видеть расширенный тип
      if (session.user) {
        if (token.id) session.user.id = token.id;
        if (token.role) session.user.role = token.role;
        if (token.emailVerified !== undefined) {
          session.user.emailVerified = token.emailVerified;
        }
      }
      return session;
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
