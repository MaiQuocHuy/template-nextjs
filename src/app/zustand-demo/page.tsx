/**
 * Zustand Demo Page
 *
 * Demonstrates all Zustand store patterns and features
 * Showcases SSR-safe implementation for Next.js 15 App Router
 */

import {
  CounterExample,
  ThemeToggle,
  SidebarToggle,
  TodosExample,
  AuthStoreExample,
} from "@/components/examples";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AuthStoreProvider } from "@/lib/auth/providers";

export const metadata = {
  title: "Zustand Demo | Next.js Template",
  description: "Demonstration of Zustand state management patterns",
};

export default function ZustandDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto p-4 md:p-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            Zustand State Management
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Complete Zustand setup for Next.js 15 with TypeScript. Demonstrates
            SSR-safe patterns, persist middleware, Immer integration, and more.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 justify-center">
          <ThemeToggle />
          <SidebarToggle />
        </div>

        {/* Pattern Info Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🏭 Pattern 1: Vanilla Store + Provider
              </CardTitle>
              <CardDescription>
                SSR-safe pattern using vanilla store factory and React Context.
                Best for per-route state and server-side rendering
                compatibility.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>✅ SSR-safe (no state leaking)</p>
              <p>✅ Fresh instance per request</p>
              <p>✅ Perfect for auth, user data</p>
              <p>📦 Examples: Counter, Auth stores</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🎣 Pattern 2: Direct Hook
              </CardTitle>
              <CardDescription>
                Simple pattern using create() hook directly. Best for
                client-only state that doesn't need SSR.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>⚠️ Client-side only</p>
              <p>✅ Simpler setup</p>
              <p>✅ Perfect for UI state</p>
              <p>📦 Examples: UI, Todos stores</p>
            </CardContent>
          </Card>
        </div>

        {/* Live Examples */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Auth Store (Vanilla + Provider + NextAuth Sync) */}
          <AuthStoreProvider>
            <AuthStoreExample />
          </AuthStoreProvider>

          {/* Todos Store (Direct Hook + Immer + Persist) */}
          <TodosExample />

          {/* Feature Highlights */}
          <Card>
            <CardHeader>
              <CardTitle>🚀 Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Middleware Stack</h3>
                <ul className="space-y-1 text-sm">
                  <li>
                    ✅ <strong>Persist:</strong> localStorage/sessionStorage
                  </li>
                  <li>
                    ✅ <strong>Immer:</strong> Mutable syntax for state updates
                  </li>
                  <li>
                    ✅ <strong>DevTools:</strong> Redux DevTools integration
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Type Safety</h3>
                <ul className="space-y-1 text-sm">
                  <li>✅ Full TypeScript support</li>
                  <li>✅ Strict typing for state & actions</li>
                  <li>✅ Inferred types from selectors</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Performance</h3>
                <ul className="space-y-1 text-sm">
                  <li>✅ Selector-based re-rendering</li>
                  <li>✅ No unnecessary updates</li>
                  <li>✅ Efficient state updates with Immer</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Next.js 15 Integration</h3>
                <ul className="space-y-1 text-sm">
                  <li>✅ SSR compatibility</li>
                  <li>✅ App Router support</li>
                  <li>✅ Server Components friendly</li>
                  <li>✅ Hydration error prevention</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documentation Link */}
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>📚 Complete Documentation</CardTitle>
            <CardDescription>
              Full guide including patterns, examples, and best practices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              Check out{" "}
              <code className="bg-muted px-2 py-1 rounded">
                ZUSTAND_GUIDE.md
              </code>{" "}
              for:
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>• Complete setup instructions</li>
              <li>• Detailed pattern explanations</li>
              <li>• Middleware configuration</li>
              <li>• TypeScript best practices</li>
              <li>• Migration guides</li>
              <li>• Debugging tips</li>
            </ul>
          </CardContent>
        </Card>

        {/* Store Architecture */}
        <Card>
          <CardHeader>
            <CardTitle>🏗️ Project Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
              {`src/
├── stores/                    # Zustand stores
│   ├── index.ts              # Central export
│   ├── auth-store.ts         # Auth (vanilla)
│   ├── counter-store.ts      # Counter (vanilla)
│   ├── ui-store.ts           # UI state (direct)
│   └── todos-store.ts        # Todos (direct)
├── providers/                 # Store providers
│   ├── index.ts
│   ├── auth-store-provider.tsx
│   ├── counter-store-provider.tsx
│   └── store-providers.ts
├── hooks/                     # Custom hooks
│   └── use-store.ts          # SSR-safe hooks
└── components/examples/       # Demo components
    ├── counter-example.tsx
    ├── todos-example.tsx
    └── auth-store-example.tsx`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
