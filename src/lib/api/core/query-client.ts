/**
 * React Query Client Configuration
 *
 * Factory function to create QueryClient instances with proper
 * SSR configuration for Next.js 15 App Router.
 *
 * Key Features:
 * - Separate client instances for server/browser
 * - Prevents data leakage between requests
 * - Optimized for streaming with pending query dehydration
 * - Default staleTime to prevent immediate refetching
 *
 * @see https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr
 */

import {
  QueryClient,
  defaultShouldDehydrateQuery,
  isServer,
} from "@tanstack/react-query";

/**
 * Creates a new QueryClient with SSR-optimized configuration
 */
export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // With SSR, we set staleTime > 0 to avoid refetching immediately on the client
        staleTime: 60 * 1000, // 1 minute

        // Retry failed queries
        retry: 1,

        // Refetch on window focus in production
        refetchOnWindowFocus: process.env.NODE_ENV === "production",
      },
      mutations: {
        // Retry mutations once
        retry: 1,
      },
      dehydrate: {
        // Include pending queries in dehydration for streaming
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",

        // Don't redact errors for Next.js error handling
        shouldDehydrateMutation: (mutation) =>
          mutation.state.status === "pending",
      },
    },
  });
}

/**
 * Singleton QueryClient for browser
 * Server always gets a new instance per request
 */
let browserQueryClient: QueryClient | undefined = undefined;

/**
 * Gets QueryClient - creates new for server, reuses singleton for browser
 *
 * IMPORTANT: This pattern prevents React from throwing away the client
 * if there's a suspense boundary and the component suspends
 */
export function getQueryClient() {
  if (isServer) {
    // Server: always make a new query client per request
    // This prevents data leaking between different users/requests
    return makeQueryClient();
  } else {
    // Browser: reuse the same query client (singleton pattern)
    // Very important for proper hydration and performance
    if (!browserQueryClient) {
      browserQueryClient = makeQueryClient();
    }
    return browserQueryClient;
  }
}
