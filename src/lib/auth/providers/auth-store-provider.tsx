/**
 * Auth Store Provider
 *
 * React Context provider for Auth Store using vanilla Zustand.
 * Integrates with NextAuth to sync authentication state.
 * SSR-safe and prevents state leaking across requests.
 *
 * Usage:
 * 1. Wrap your app with AuthStoreProvider in layout.tsx
 * 2. Use useAuthStore hook in client components
 * 3. The provider syncs with NextAuth session automatically
 *
 * @example
 * ```tsx
 * // In layout.tsx
 * <AuthStoreProvider>
 *   <YourComponent />
 * </AuthStoreProvider>
 *
 * // In client component
 * const user = useAuthStore((state) => state.user)
 * const setUser = useAuthStore((state) => state.setUser)
 * ```
 */

"use client";

import {
  type ReactNode,
  createContext,
  useRef,
  useContext,
  useEffect,
} from "react";
import { useStore } from "zustand";
import { useSession } from "next-auth/react";

import {
  type AuthStore,
  createAuthStore,
  defaultAuthState,
  type User,
} from "@/lib/auth/stores/auth-store";

// ============================================
// Context
// ============================================

export type AuthStoreApi = ReturnType<typeof createAuthStore>;

export const AuthStoreContext = createContext<AuthStoreApi | undefined>(
  undefined
);

// ============================================
// Provider
// ============================================

export interface AuthStoreProviderProps {
  children: ReactNode;
}

export const AuthStoreProvider = ({ children }: AuthStoreProviderProps) => {
  const storeRef = useRef<AuthStoreApi | null>(null);

  if (storeRef.current === null) {
    storeRef.current = createAuthStore(defaultAuthState);
  }

  // Sync with NextAuth session
  const { data: session, status } = useSession();

  useEffect(() => {
    if (!storeRef.current) return;

    const store = storeRef.current;

    if (status === "loading") {
      store.getState().setLoading(true);
    } else if (status === "authenticated" && session?.user) {
      store.getState().setUser(session.user as User);
    } else {
      store.getState().clearAuth();
    }
  }, [session, status]);

  return (
    <AuthStoreContext.Provider value={storeRef.current}>
      {children}
    </AuthStoreContext.Provider>
  );
};

// ============================================
// Hook
// ============================================

/**
 * Custom hook to access Auth Store
 * Must be used within AuthStoreProvider
 */
export const useAuthStore = <T,>(selector: (store: AuthStore) => T): T => {
  const authStoreContext = useContext(AuthStoreContext);

  if (!authStoreContext) {
    throw new Error("useAuthStore must be used within AuthStoreProvider");
  }

  return useStore(authStoreContext, selector);
};
