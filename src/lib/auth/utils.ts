import { auth } from "./auth";
import { redirect } from "next/navigation";
import { cache } from "react";

/**
 * Authentication Utilities
 * Helper functions for authentication in Next.js 15 App Router
 * Following best practices for server-side auth checks
 */

/**
 * Get current session (cached)
 * Use this in Server Components to get the current session
 * Cached per request to avoid multiple auth checks
 *
 * @returns Current session or null if not authenticated
 */
const getSession = cache(async () => {
  const session = await auth();
  return session;
});

/**
 * Get current user (cached)
 * Use this in Server Components to get the current user
 *
 * @returns Current user or null if not authenticated
 */
const getCurrentUser = cache(async () => {
  const session = await getSession();
  return session?.user || null;
});

/**
 * Require authentication
 * Use this in Server Components/Actions that require authentication
 * Redirects to login page if not authenticated
 *
 * @param redirectTo - Optional redirect URL after login
 * @returns Current session
 */
async function requireAuth(redirectTo?: string) {
  const session = await getSession();

  if (!session?.user) {
    const callbackUrl = redirectTo || "/dashboard";
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  return session;
}

/**
 * Require guest (not authenticated)
 * Use this in Server Components that should only be accessed by guests
 * Redirects to dashboard if already authenticated
 */
async function requireGuest() {
  const session = await getSession();

  if (session?.user) {
    redirect("/dashboard");
  }
}

/**
 * Check if user is authenticated
 * Use this for conditional rendering in Server Components
 *
 * @returns true if user is authenticated
 */
async function isAuthenticated() {
  const session = await getSession();
  return !!session?.user;
}

/**
 * Get access token from session
 * Use this when making authenticated API requests
 *
 * @returns Access token or null if not authenticated
 */
async function getAccessToken() {
  const session = await getSession();
  return session?.accessToken || null;
}

/**
 * Get refresh token from session
 * Use this when refreshing access tokens
 *
 * @returns Refresh token or null if not authenticated
 */
async function getRefreshToken() {
  const session = await getSession();
  return session?.refreshToken || null;
}

export {
  getSession,
  getCurrentUser,
  requireAuth,
  requireGuest,
  isAuthenticated,
  getAccessToken,
  getRefreshToken,
};
