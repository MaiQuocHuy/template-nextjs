import { handlers } from "@/lib/auth/auth";

/**
 * NextAuth Route Handlers
 * Following Next.js 15 App Router conventions
 *
 * This handles all NextAuth API routes:
 * - /api/auth/signin
 * - /api/auth/signout
 * - /api/auth/callback/*
 * - /api/auth/session
 * - /api/auth/providers
 * - /api/auth/csrf
 */

export const { GET, POST } = handlers;
