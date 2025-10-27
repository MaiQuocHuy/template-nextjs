/**
 * UI Store
 *
 * Manages global UI state such as theme, sidebar, modals, notifications.
 * Uses immer middleware for simplified nested state updates.
 * Uses persist middleware to remember user preferences.
 *
 * @example
 * ```tsx
 * const { theme, setTheme, toggleSidebar } = useUIStore()
 * ```
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { devtools } from "zustand/middleware";
import type {} from "@redux-devtools/extension";

// ============================================
// Types
// ============================================

export type Theme = "light" | "dark" | "system";

export interface Modal {
  id: string;
  isOpen: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
}

export interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  message: string;
  duration?: number;
}

export interface UIState {
  theme: Theme;
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  modals: Record<string, Modal>;
  notifications: Notification[];
  isLoading: boolean;
  loadingMessage?: string;
}

export interface UIActions {
  // Theme
  setTheme: (theme: Theme) => void;

  // Sidebar
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;

  // Modals
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  openModal: (id: string, data?: any) => void;
  closeModal: (id: string) => void;
  toggleModal: (id: string) => void;

  // Notifications
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;

  // Loading
  setLoading: (isLoading: boolean, message?: string) => void;
}

export type UIStore = UIState & UIActions;

// ============================================
// Store
// ============================================

export const useUIStore = create<UIStore>()(
  devtools(
    persist(
      immer((set) => ({
        // Initial State
        theme: "system",
        sidebarOpen: true,
        sidebarCollapsed: false,
        modals: {},
        notifications: [],
        isLoading: false,
        loadingMessage: undefined,

        // Theme Actions
        setTheme: (theme) =>
          set((state) => {
            state.theme = theme;
          }),

        // Sidebar Actions
        toggleSidebar: () =>
          set((state) => {
            state.sidebarOpen = !state.sidebarOpen;
          }),

        setSidebarOpen: (open) =>
          set((state) => {
            state.sidebarOpen = open;
          }),

        toggleSidebarCollapsed: () =>
          set((state) => {
            state.sidebarCollapsed = !state.sidebarCollapsed;
          }),

        // Modal Actions
        openModal: (id, data) =>
          set((state) => {
            state.modals[id] = { id, isOpen: true, data };
          }),

        closeModal: (id) =>
          set((state) => {
            if (state.modals[id]) {
              state.modals[id].isOpen = false;
            }
          }),

        toggleModal: (id) =>
          set((state) => {
            if (state.modals[id]) {
              state.modals[id].isOpen = !state.modals[id].isOpen;
            } else {
              state.modals[id] = { id, isOpen: true };
            }
          }),

        // Notification Actions
        addNotification: (notification) =>
          set((state) => {
            const id = `notif-${Date.now()}-${Math.random()}`;
            state.notifications.push({ ...notification, id });
          }),

        removeNotification: (id) =>
          set((state) => {
            state.notifications = state.notifications.filter(
              (n) => n.id !== id
            );
          }),

        clearNotifications: () =>
          set((state) => {
            state.notifications = [];
          }),

        // Loading Actions
        setLoading: (isLoading, message) =>
          set((state) => {
            state.isLoading = isLoading;
            state.loadingMessage = message;
          }),
      })),
      {
        name: "ui-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          theme: state.theme,
          sidebarCollapsed: state.sidebarCollapsed,
        }),
      }
    ),
    { name: "UI Store" }
  )
);
