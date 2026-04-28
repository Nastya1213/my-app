// src/lib/auth.ts
import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import EmailProvider from "next-auth/providers/email";
import bcrypt from "bcryptjs";

import { AppDataSource, initDataSource } from "@/db/AppDataSource";
import { User } from "@/db/entity/User.entity";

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

        await initDataSource();
        const userRepo = AppDataSource.getRepository(User);

        const user = await userRepo.findOne({
          where: { email: credentials.email as string },
          relations: ["role"],
        });

        if (!user) return null;

        if (!user.emailVerified) {
          return null;
        }

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password_hash
        );

        if (!isValid) return null;

        return {
          id: user.id.toString(),
          email: user.email ?? null,
          name: `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() || null,
          role: user.role?.name || "customer",
          emailVerified: user.emailVerified,
        };
      },
    }),

    // EmailProvider({
    //   server: {
    //     host: process.env.EMAIL_SERVER_HOST,
    //     port: Number(process.env.EMAIL_SERVER_PORT || 587),
    //     auth: {
    //       user: process.env.EMAIL_SERVER_USER,
    //       pass: process.env.EMAIL_SERVER_PASSWORD,
    //     },
    //   },
    //   from: process.env.EMAIL_FROM || "Цветочный магазин <no-reply@bulvar.ru>",
    // }),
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