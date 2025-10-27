/**
 * Store Exports
 *
 * Centralized exports for all Zustand stores
 */

// UI Store (Client-only)
export { useUIStore } from "./ui-store";
export type {
  UIStore,
  UIState,
  UIActions,
  Theme,
  Modal,
  Notification,
} from "./ui-store";

// Todos Store (Client-only with persistence)
export { useTodosStore } from "./todos-store";
export type {
  TodosStore,
  TodosState,
  TodosActions,
  Todo,
  TodoFilter,
} from "./todos-store";

// Counter Store (Vanilla - SSR-safe)
export { createCounterStore, defaultCounterState } from "./counter-store";
export type {
  CounterStore,
  CounterState,
  CounterActions,
} from "./counter-store";

// Auth Store (Vanilla - SSR-safe)
export {
  createAuthStore,
  defaultAuthState,
} from "../lib/auth/stores/auth-store";
export type {
  AuthStore,
  AuthState,
  AuthActions,
} from "../lib/auth/stores/auth-store";

// Collections Store (Client-only)
export { useCollectionsStore } from "./collections-store";

// Collection Search Store (Client-only)
export { useCollectionSearchStore } from "./collection-search-store";
