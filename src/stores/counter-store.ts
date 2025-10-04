/**
 * Counter Store (Example)
 *
 * Demonstration store showing Zustand patterns for Next.js 15 App Router.
 * Uses vanilla store factory pattern to prevent state sharing across requests.
 *
 * @example
 * ```tsx
 * const { count, incrementCount, decrementCount } = useCounterStore()
 * ```
 */

import { createStore } from "zustand/vanilla";

// ============================================
// Types
// ============================================

export interface CounterState {
  count: number;
}

export interface CounterActions {
  incrementCount: () => void;
  decrementCount: () => void;
  resetCount: () => void;
  setCount: (count: number) => void;
}

export type CounterStore = CounterState & CounterActions;

// ============================================
// Initial State
// ============================================

export const defaultCounterState: CounterState = {
  count: 0,
};

// ============================================
// Store Factory
// ============================================

/**
 * Creates a new counter store instance
 * Factory pattern ensures fresh store per request (SSR-safe)
 */
export const createCounterStore = (
  initState: CounterState = defaultCounterState
) => {
  return createStore<CounterStore>()((set, get) => ({
    ...initState,

    incrementCount: () => set((state) => ({ count: state.count + 1 })),

    decrementCount: () => set((state) => ({ count: state.count - 1 })),

    resetCount: () => set({ count: 0 }),

    setCount: (count) => set({ count }),
  }));
};
