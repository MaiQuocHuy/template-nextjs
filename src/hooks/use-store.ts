/**
 * Zustand Hooks
 *
 * Custom hooks for working with Zustand stores in Next.js 15
 */

"use client";

import { useState, useEffect } from "react";

// ============================================
// SSR-Safe Store Hook
// ============================================

/**
 * Custom hook for safe hydration with Zustand stores
 * Prevents hydration mismatches when using persist middleware
 *
 * @example
 * ```tsx
 * const bears = useStore(useBearStore, (state) => state.bears)
 *
 * if (bears === undefined) {
 *   return <div>Loading...</div>
 * }
 * ```
 */
export const useStore = <T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  callback: (state: T) => F
) => {
  const result = store(callback) as F;
  const [data, setData] = useState<F>();

  useEffect(() => {
    setData(result);
  }, [result]);

  return data;
};

// ============================================
// Hydration Status Hook
// ============================================

/**
 * Hook to check if component has hydrated
 * Useful for conditional rendering based on hydration state
 *
 * @example
 * ```tsx
 * const hasHydrated = useHasHydrated()
 *
 * if (!hasHydrated) {
 *   return <div>Loading...</div>
 * }
 * ```
 */
export const useHasHydrated = () => {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  return hasHydrated;
};

// ============================================
// Store Value Hook with Default
// ============================================

/**
 * Hook to get store value with a default fallback
 * Useful for preventing undefined values during SSR
 *
 * @example
 * ```tsx
 * const count = useStoreWithDefault(
 *   useCounterStore,
 *   (state) => state.count,
 *   0
 * )
 * ```
 */
export const useStoreWithDefault = <T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  callback: (state: T) => F,
  defaultValue: F
): F => {
  const result = useStore(store, callback);
  return result !== undefined ? result : defaultValue;
};
