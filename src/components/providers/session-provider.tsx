"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";

/**
 * Session Provider Component
 * Wraps the app to provide session context to all client components
 * Following Next.js 15 and NextAuth v5 best practices
 *
 * @param children - Child components
 * @param session - Optional initial session (for SSR)
 */
export function SessionProvider({
  children,
  session,
}: {
  children: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  session?: any;
}) {
  return (
    <NextAuthSessionProvider session={session}>
      {children}
    </NextAuthSessionProvider>
  );
}
