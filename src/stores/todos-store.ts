/**
 * Todos Store (Example)
 *
 * Demonstrates complex state management with Immer middleware.
 * Shows how to handle arrays and nested objects efficiently.
 * Uses persist middleware for data persistence.
 *
 * @example
 * ```tsx
 * const { todos, addTodo, toggleTodo } = useTodosStore()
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

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: Date;
  updatedAt: Date;
}

export type TodoFilter = "all" | "active" | "completed";

export interface TodosState {
  todos: Record<string, Todo>;
  filter: TodoFilter;
}

export interface TodosActions {
  // CRUD Operations
  addTodo: (todo: Omit<Todo, "id" | "createdAt" | "updatedAt">) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;

  // Batch Operations
  clearCompleted: () => void;
  toggleAll: () => void;

  // Filter
  setFilter: (filter: TodoFilter) => void;

  // Selectors (computed values)
  getTodoById: (id: string) => Todo | undefined;
  getFilteredTodos: () => Todo[];
  getStats: () => { total: number; active: number; completed: number };
}

export type TodosStore = TodosState & TodosActions;

// ============================================
// Store
// ============================================

export const useTodosStore = create<TodosStore>()(
  devtools(
    persist(
      immer((set, get) => ({
        // Initial State
        todos: {},
        filter: "all",

        // Add new todo
        addTodo: (todo) =>
          set((state) => {
            const id = `todo-${Date.now()}-${Math.random()}`;
            const now = new Date();

            state.todos[id] = {
              ...todo,
              id,
              createdAt: now,
              updatedAt: now,
            };
          }),

        // Update existing todo
        updateTodo: (id, updates) =>
          set((state) => {
            if (state.todos[id]) {
              state.todos[id] = {
                ...state.todos[id],
                ...updates,
                updatedAt: new Date(),
              };
            }
          }),

        // Delete todo
        deleteTodo: (id) =>
          set((state) => {
            delete state.todos[id];
          }),

        // Toggle todo completion
        toggleTodo: (id) =>
          set((state) => {
            if (state.todos[id]) {
              state.todos[id].completed = !state.todos[id].completed;
              state.todos[id].updatedAt = new Date();
            }
          }),

        // Clear all completed todos
        clearCompleted: () =>
          set((state) => {
            Object.keys(state.todos).forEach((id) => {
              if (state.todos[id].completed) {
                delete state.todos[id];
              }
            });
          }),

        // Toggle all todos
        toggleAll: () =>
          set((state) => {
            const allCompleted = Object.values(state.todos).every(
              (todo) => todo.completed
            );

            Object.keys(state.todos).forEach((id) => {
              state.todos[id].completed = !allCompleted;
              state.todos[id].updatedAt = new Date();
            });
          }),

        // Set filter
        setFilter: (filter) =>
          set((state) => {
            state.filter = filter;
          }),

        // Get todo by ID
        getTodoById: (id) => {
          return get().todos[id];
        },

        // Get filtered todos
        getFilteredTodos: () => {
          const { todos, filter } = get();
          const todoList = Object.values(todos);

          switch (filter) {
            case "active":
              return todoList.filter((todo) => !todo.completed);
            case "completed":
              return todoList.filter((todo) => todo.completed);
            default:
              return todoList;
          }
        },

        // Get statistics
        getStats: () => {
          const todos = Object.values(get().todos);
          return {
            total: todos.length,
            active: todos.filter((t) => !t.completed).length,
            completed: todos.filter((t) => t.completed).length,
          };
        },
      })),
      {
        name: "todos-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          todos: state.todos,
        }),
      }
    ),
    { name: "Todos Store" }
  )
);
