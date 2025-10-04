import type { NextAuthConfig } from "next-auth";
import path from "path";

/**
 * NextAuth Configuration
 * Following Next.js 15 App Router best practices
 *
 * This config is used in middleware for edge-compatible auth checks
 * Keep this file minimal and edge-compatible (no Node.js APIs)
 */
export const authConfig = {
  // Custom pages
  pages: {
    signIn: "/login",
    error: "/login",
  },

  // Callback functions
  callbacks: {
    /**
     * Authorization callback
     * Runs on every request with middleware
     * Controls access to protected routes
     */
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      // Define protected routes
      const isProtectedRoute =
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/profile") ||
        pathname.startsWith("/settings");

      // Define auth routes (login, signup)
      const isAuthRoute =
        pathname.startsWith("/login") || pathname.startsWith("/signup");

      // Protect routes that require authentication
      if (isProtectedRoute) {
        if (isLoggedIn) {
          return true;
        }
        // Redirect to login with callback URL
        return false;
      }

      // Redirect authenticated users away from auth pages
      if (isAuthRoute && isLoggedIn) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      // Allow access to public routes
      return true;
    },
  },

  // Providers will be added in auth.ts
  providers: [],
} satisfies NextAuthConfig;
