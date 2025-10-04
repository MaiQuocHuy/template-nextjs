# Next.js Boilerplate - Complete Guide

> **Single consolidated documentation for Authentication, API Client, React Query, and Zustand state management.**

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [Project Structure](#project-structure)
3. [Unified API Client](#unified-api-client)
4. [Authentication](#authentication)
5. [React Query Integration](#react-query-integration)
6. [Zustand State Management](#zustand-state-management)
7. [Demo Pages](#demo-pages)
8. [Best Practices](#best-practices)

---

## Quick Start

### Installation

```bash
npm install
```

### Environment Variables

Create `.env.local`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Backend API
NEXT_PUBLIC_API_URL="http://localhost:8080/api"
```

### Run Development Server

```bash
npm run dev
```

Visit:

- **App**: http://localhost:3000
- **Categories Demo**: http://localhost:3000/api-demo/categories
- **Discounts Demo**: http://localhost:3000/api-demo/discounts

---

## Project Structure

```
src/
├── app/                      # Next.js 15 App Router
│   ├── api/auth/[...nextauth]/  # NextAuth endpoints
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   ├── dashboard/           # Protected dashboard
│   └── api-demo/            # API demo pages
│       ├── categories/      # Public API demo
│       └── discounts/       # Authenticated API demo
│
├── lib/
│   ├── api-client.ts        # ⭐ Unified API client (522 lines)
│   ├── api-setup.ts         # API interceptor setup component
│   ├── auth/
│   │   ├── auth.ts          # NextAuth configuration
│   │   ├── actions.ts       # Server actions (login/signup)
│   │   └── api-client.ts    # Re-exports unified client (backward compatibility)
│   └── react-query/
│       ├── api-client.ts    # Re-exports unified client
│       ├── api/
│       │   ├── categories.api.ts  # Categories API functions
│       │   └── discounts.api.ts   # Discounts API functions
│       └── queries/
│           ├── categories.queries.ts  # useCategories(), useCategory()
│           └── discounts.queries.ts   # useDiscounts(), mutations
│
├── stores/                  # Zustand stores
│   ├── auth-store.ts        # Authentication state
│   ├── counter-store.ts     # Counter example
│   ├── todos-store.ts       # Todos example
│   └── ui-store.ts          # UI state (theme, sidebar)
│
├── providers/               # React context providers
│   ├── auth-store-provider.tsx
│   ├── counter-store-provider.tsx
│   └── store-providers.ts
│
└── components/
    ├── ui/                  # shadcn/ui components
    └── examples/            # Example components
        ├── auth-store-example.tsx
        ├── counter-example.tsx
        └── todos-example.tsx
```

---

## Unified API Client

### Architecture

The project uses a **single unified API client** (`src/lib/api-client.ts`) with:

- ✅ Native `fetch` API (no external dependencies)
- ✅ TypeScript generics for type safety
- ✅ Interceptor system (auth, logging, error handling)
- ✅ Automatic retry with exponential backoff
- ✅ Request/response transformation
- ✅ Configurable timeout (default: 30s)

### Basic Usage

```typescript
import { api } from "@/lib/api-client";

// GET request
const categories = await api.get<Category[]>("/categories");

// POST with data
const newDiscount = await api.post<Discount>("/discounts", {
  code: "SAVE20",
  discountPercent: 20,
  type: "GENERAL",
});

// PUT/PATCH/DELETE
await api.put<Discount>(`/discounts/${id}`, updateData);
await api.delete(`/discounts/${id}`);
```

### Authenticated Requests

**Automatic Bearer Token** via interceptor:

```typescript
// Setup runs once at app startup (src/lib/api-setup.ts)
setupAuthInterceptor(async () => {
  const session = await getSession();
  return session?.accessToken; // Automatically added to headers
});

// All API calls after setup automatically include:
// Authorization: Bearer <token>
```

### Response Format

Backend returns standardized responses:

```typescript
interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}
```

### Error Handling

```typescript
import { ApiRequestError } from "@/lib/api-client";

try {
  const data = await api.get("/protected-route");
} catch (error) {
  if (error instanceof ApiRequestError) {
    console.error("Status:", error.status);
    console.error("Message:", error.message);
    console.error("Data:", error.data);
  }
}
```

### Configuration

```typescript
import { api } from "@/lib/api-client";

// Custom timeout (default: 30s)
api.setTimeout(60000); // 60 seconds

// Interceptors
api.addRequestInterceptor(async (config) => {
  config.headers["X-Custom-Header"] = "value";
  return config;
});

api.addResponseInterceptor(async (response) => {
  console.log("Response:", response.status);
  return response;
});
```

---

## Authentication

### NextAuth v5 Setup

**Configuration**: `src/lib/auth/auth.ts`

```typescript
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { type: "email" },
        password: { type: "password" },
      },
      authorize: async (credentials) => {
        // Authenticate via backend API
        const response = await api.post("/auth/login", {
          email: credentials.email,
          password: credentials.password,
        });

        return {
          id: response.data.userId,
          email: response.data.email,
          name: response.data.name,
          accessToken: response.data.accessToken,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
      }
      return token;
    },
    session({ session, token }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },
});
```

### Server Actions

**Login**: `src/lib/auth/actions.ts`

```typescript
"use server";

import { signIn } from "./auth";

export async function loginAction(email: string, password: string) {
  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: "Invalid credentials" };
  }
}
```

### Client-Side Usage

```typescript
"use client";

import { useSession, signOut } from "next-auth/react";

export function ProfileButton() {
  const { data: session, status } = useSession();

  if (status === "loading") return <div>Loading...</div>;
  if (status === "unauthenticated") return <a href="/login">Login</a>;

  return (
    <div>
      <p>Welcome, {session.user.name}!</p>
      <button onClick={() => signOut()}>Logout</button>
    </div>
  );
}
```

### Server-Side Protection

```typescript
import { auth } from "@/lib/auth/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return <div>Protected Content</div>;
}
```

### Middleware Protection

```typescript
// middleware.ts
import { auth } from "./lib/auth/auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isProtected = req.nextUrl.pathname.startsWith("/dashboard");

  if (isProtected && !isLoggedIn) {
    return Response.redirect(new URL("/login", req.url));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
```

---

## React Query Integration

### Setup

**Provider**: `src/lib/react-query/index.tsx`

```typescript
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      retry: 2,
    },
  },
});

export function ReactQueryProvider({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}
```

### Query Hooks

**Categories (Public API)**:

```typescript
import {
  useCategories,
  useCategory,
} from "@/lib/react-query/queries/categories.queries";

function CategoriesList() {
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {categories?.map((cat) => (
        <li key={cat.id}>{cat.name}</li>
      ))}
    </ul>
  );
}
```

**Discounts (Authenticated with Pagination)**:

```typescript
import { useDiscounts } from "@/lib/react-query/queries/discounts.queries";

function DiscountsList() {
  const [page, setPage] = useState(0);

  const { data: response, isLoading } = useDiscounts({
    page,
    size: 10,
    sortBy: "createdAt",
    sortDir: "DESC",
  });

  const discounts = response?.data.content || [];
  const pageInfo = response?.data.page;

  return (
    <div>
      {discounts.map((discount) => (
        <div key={discount.id}>
          {discount.code} - {discount.discountPercent}%
        </div>
      ))}

      <button onClick={() => setPage((p) => p - 1)} disabled={pageInfo?.first}>
        Previous
      </button>

      <span>Page {(pageInfo?.number ?? 0) + 1}</span>

      <button onClick={() => setPage((p) => p + 1)} disabled={pageInfo?.last}>
        Next
      </button>
    </div>
  );
}
```

### Mutations

```typescript
import {
  useCreateDiscount,
  useUpdateDiscount,
  useDeleteDiscount,
} from "@/lib/react-query/queries/discounts.queries";

function DiscountForm() {
  const createMutation = useCreateDiscount();

  const handleSubmit = async (data) => {
    try {
      await createMutation.mutateAsync({
        code: "SAVE20",
        discountPercent: 20,
        type: "GENERAL",
        description: "20% off",
      });
      toast.success("Discount created!");
    } catch (error) {
      toast.error("Failed to create discount");
    }
  };

  return (
    <button onClick={handleSubmit} disabled={createMutation.isPending}>
      {createMutation.isPending ? "Creating..." : "Create"}
    </button>
  );
}
```

### Query Key Structure

```typescript
// src/lib/react-query/queries/discounts.queries.ts
export const discountsKeys = {
  all: ["discounts"],
  lists: () => [...discountsKeys.all, "list"],
  list: (params) => [...discountsKeys.lists(), params],
  details: () => [...discountsKeys.all, "detail"],
  detail: (id) => [...discountsKeys.details(), id],
};

// Usage
queryClient.invalidateQueries({ queryKey: discountsKeys.lists() });
```

---

## Zustand State Management

### Store Pattern

**Basic Store**: `src/stores/counter-store.ts`

```typescript
import { createStore } from "zustand/vanilla";

export interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const createCounterStore = (initialCount = 0) => {
  return createStore<CounterState>((set) => ({
    count: initialCount,
    increment: () => set((state) => ({ count: state.count + 1 })),
    decrement: () => set((state) => ({ count: state.count - 1 })),
    reset: () => set({ count: initialCount }),
  }));
};

export type CounterStore = ReturnType<typeof createCounterStore>;
```

### Provider Pattern

**Provider**: `src/providers/counter-store-provider.tsx`

```typescript
"use client";

import { createContext, useContext, useRef } from "react";
import { useStore } from "zustand";
import { createCounterStore, type CounterStore } from "@/stores/counter-store";

const CounterStoreContext = createContext<CounterStore | null>(null);

export function CounterStoreProvider({ children, initialCount = 0 }) {
  const storeRef = useRef<CounterStore>();

  if (!storeRef.current) {
    storeRef.current = createCounterStore(initialCount);
  }

  return (
    <CounterStoreContext.Provider value={storeRef.current}>
      {children}
    </CounterStoreContext.Provider>
  );
}

export function useCounterStore<T>(selector: (state: CounterState) => T): T {
  const store = useContext(CounterStoreContext);
  if (!store) throw new Error("Missing CounterStoreProvider");
  return useStore(store, selector);
}
```

### Component Usage

```typescript
"use client";

import { useCounterStore } from "@/providers/counter-store-provider";

export function CounterComponent() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}
```

### Advanced: Persist Store

```typescript
import { persist } from "zustand/middleware";

export const createCounterStore = (initialCount = 0) => {
  return createStore<CounterState>()(
    persist(
      (set) => ({
        count: initialCount,
        increment: () => set((state) => ({ count: state.count + 1 })),
      }),
      { name: "counter-storage" }
    )
  );
};
```

### UI Store Example

```typescript
// src/stores/ui-store.ts
export interface UIState {
  theme: "light" | "dark";
  isSidebarOpen: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

export const createUIStore = () => {
  return createStore<UIState>((set) => ({
    theme: "light",
    isSidebarOpen: true,
    toggleTheme: () =>
      set((state) => ({
        theme: state.theme === "light" ? "dark" : "light",
      })),
    toggleSidebar: () =>
      set((state) => ({
        isSidebarOpen: !state.isSidebarOpen,
      })),
  }));
};
```

---

## Demo Pages

### Categories Demo (Public API)

**Path**: `/api-demo/categories`

**Features**:

- ✅ Public API (no authentication)
- ✅ List all categories
- ✅ View category details
- ✅ Automatic caching
- ✅ Background refetching

**Code**: `src/app/api-demo/categories/page.tsx`

### Discounts Demo (Authenticated)

**Path**: `/api-demo/discounts`

**Features**:

- 🔒 Requires authentication
- ✅ Bearer token auto-added
- ✅ Pagination (page/size params)
- ✅ Create/Update/Delete operations
- ✅ Optimistic updates
- ✅ Cache invalidation

**Code**: `src/app/api-demo/discounts/page.tsx`

---

## Best Practices

### 1. API Client Usage

✅ **DO**: Use unified client for all API calls

```typescript
import { api } from "@/lib/api-client";
const data = await api.get("/endpoint");
```

❌ **DON'T**: Create separate fetch logic

```typescript
// Avoid this
const response = await fetch("/api/endpoint");
```

### 2. React Query

✅ **DO**: Use query hooks for data fetching

```typescript
const { data } = useCategories();
```

✅ **DO**: Use mutations for data changes

```typescript
const mutation = useCreateDiscount();
await mutation.mutateAsync(data);
```

❌ **DON'T**: Mix async/await with queries in components

```typescript
// Avoid this
const [data, setData] = useState(null);
useEffect(() => {
  getCategories().then(setData);
}, []);
```

### 3. Zustand Stores

✅ **DO**: Use selectors to prevent re-renders

```typescript
const count = useCounterStore((state) => state.count);
```

❌ **DON'T**: Select entire store

```typescript
// Avoid this - re-renders on any change
const store = useCounterStore((state) => state);
```

### 4. Authentication

✅ **DO**: Use server-side auth checks for protected pages

```typescript
const session = await auth();
if (!session) redirect("/login");
```

✅ **DO**: Use middleware for route protection

```typescript
// middleware.ts
export default auth((req) => {
  /* ... */
});
```

❌ **DON'T**: Rely only on client-side checks

### 5. Type Safety

✅ **DO**: Use TypeScript generics

```typescript
const data = await api.get<Category[]>("/categories");
```

✅ **DO**: Define response types

```typescript
interface ApiResponse<T> {
  statusCode: number;
  data: T;
}
```

---

## Quick Reference

### API Client

```typescript
import { api } from '@/lib/api-client'

// CRUD operations
api.get<T>(url, params?, config?)
api.post<T>(url, data?, params?, config?)
api.put<T>(url, data?, params?, config?)
api.patch<T>(url, data?, params?, config?)
api.delete<T>(url, params?, config?)
```

### React Query

```typescript
// Queries
useCategories();
useCategory(id);
useDiscounts(params);
useDiscount(id);

// Mutations
useCreateDiscount();
useUpdateDiscount();
useDeleteDiscount();
```

### Zustand

```typescript
// Hook usage
const value = useStore((state) => state.value);
const action = useStore((state) => state.action);
```

### NextAuth

```typescript
// Server-side
const session = await auth();

// Client-side
const { data: session, status } = useSession();
await signIn("credentials", { email, password });
await signOut();
```

---

## Resources

- **Next.js**: https://nextjs.org/docs
- **React Query**: https://tanstack.com/query
- **Zustand**: https://github.com/pmndrs/zustand
- **NextAuth**: https://authjs.dev/
- **shadcn/ui**: https://ui.shadcn.com/

---

_Last Updated: 2025-01-10_
