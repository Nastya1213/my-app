// src/app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/lib/auth";

// Это обязательно для App Router + NextAuth v4
export const dynamic = 'force-dynamic';

export const GET = handlers.GET;
export const POST = handlers.POST;