/**
 * Authentication Store
 *
 * Manages authentication state including user data and session info.
 * Uses persist middleware to maintain auth state across page reloads.
 * Integrates with NextAuth session management.
 *
 * @example
 * ```tsx
 * const { user, setUser, clearAuth } = useAuthStore()
 * ```
 */

import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";

// ============================================
// Types
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  bio: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthActions {
  setUser: (user: User | null) => void;
  clearAuth: () => void;
  setLoading: (isLoading: boolean) => void;
  updateUser: (updates: Partial<User>) => void;
}

export type AuthStore = AuthState & AuthActions;

// ============================================
// Initial State
// ============================================

export const defaultAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

// ============================================
// Store Factory
// ============================================

export const createAuthStore = (initState: AuthState = defaultAuthState) => {
  return createStore<AuthStore>()(
    persist(
      (set, get) => ({
        ...initState,

        // Set user and update authentication status
        setUser: (user) =>
          set({
            user,
            isAuthenticated: !!user,
            isLoading: false,
          }),

        // Clear authentication state
        clearAuth: () =>
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          }),

        // Set loading state
        setLoading: (isLoading) => set({ isLoading }),

        // Update specific user fields
        updateUser: (updates) => {
          const currentUser = get().user;
          if (!currentUser) return;

          set({
            user: { ...currentUser, ...updates },
          });
        },
      }),
      {
        name: "auth-storage",
        storage: createJSONStorage(() => sessionStorage),
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    )
  );
};
