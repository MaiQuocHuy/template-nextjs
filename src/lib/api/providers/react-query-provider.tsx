/**
 * React Query Provider Component
 *
 * Provides QueryClient context to the entire application with
 * streaming hydration support for Next.js 15 App Router.
 *
 * Features:
 * - SSR-safe QueryClient initialization
 * - Streaming hydration with ReactQueryStreamedHydration
 * - React Query DevTools in development
 * - Proper client/server separation
 *
 * Usage:
 * Wrap your app in layout.tsx:
 * ```tsx
 * <ReactQueryProvider>
 *   {children}
 * </ReactQueryProvider>
 * ```
 *
 * @see https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr
 */

"use client";

import * as React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReactQueryStreamedHydration } from "@tanstack/react-query-next-experimental";
import { getQueryClient } from "../core/query-client";

export interface ReactQueryProviderProps {
  children: React.ReactNode;
}

/**
 * React Query Provider with streaming hydration
 *
 * IMPORTANT: This component must be a Client Component ('use client')
 * because QueryClientProvider uses React Context under the hood
 */
export function ReactQueryProvider({ children }: ReactQueryProviderProps) {
  // NOTE: Avoid useState when initializing the query client if you don't
  //       have a suspense boundary between this and the code that may
  //       suspend because React will throw away the client on the initial
  //       render if it suspends and there is no boundary
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Streaming hydration for better performance */}
      <ReactQueryStreamedHydration>{children}</ReactQueryStreamedHydration>

      {/* DevTools only in development */}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-left"
        />
      )}
    </QueryClientProvider>
  );
}
