/**
 * usePrefetch Hook
 *
 * Custom hook for prefetching queries on user interaction
 * Useful for optimizing perceived performance
 *
 * @example
 * ```tsx
 * const prefetch = usePrefetch()
 *
 * <button
 *   onMouseEnter={() => prefetch(['users', userId], () => fetchUser(userId))}
 * >
 *   View User
 * </button>
 * ```
 */

"use client";

import { useQueryClient, type QueryKey } from "@tanstack/react-query";
import { useCallback } from "react";

export function usePrefetch() {
  const queryClient = useQueryClient();

  return useCallback(
    <TData = unknown>(
      queryKey: QueryKey,
      queryFn: () => Promise<TData>,
      options?: {
        staleTime?: number;
      }
    ) => {
      queryClient.prefetchQuery({
        queryKey,
        queryFn,
        staleTime: options?.staleTime,
      });
    },
    [queryClient]
  );
}
