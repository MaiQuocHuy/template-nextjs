/**
 * React Query Demo Page
 *
 * Demonstrates TanStack Query features:
 * - Data fetching with useQuery
 * - Mutations with useMutation
 * - Optimistic updates
 * - Cache management
 * - Prefetching
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "React Query Demo - TanStack Query Showcase",
  description:
    "Comprehensive demonstration of React Query patterns in Next.js 15",
};

export default function ReactQueryDemoPage() {
  return (
    <div className="container mx-auto py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-bold">React Query Demo</h1>
          <Badge variant="outline">TanStack Query v5</Badge>
        </div>
        <p className="text-lg text-muted-foreground">
          Comprehensive demonstration of React Query patterns with Next.js 15
          App Router
        </p>
      </div>

      {/* Features Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Features Demonstrated</CardTitle>
          <CardDescription>
            This demo showcases best practices for data fetching and state
            management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <FeatureCard
              title="🔄 Auto Refetching"
              description="Automatic background refetching on stale data"
            />
            <FeatureCard
              title="⚡ Optimistic Updates"
              description="Instant UI updates with automatic rollback"
            />
            <FeatureCard
              title="🎯 Smart Caching"
              description="Intelligent cache management and invalidation"
            />
            <FeatureCard
              title="🚀 Prefetching"
              description="Server-side data prefetching for faster loads"
            />
            <FeatureCard
              title="🔁 Retry Logic"
              description="Automatic retry on failed requests"
            />
            <FeatureCard
              title="🎨 TypeScript"
              description="Full type safety throughout"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Start */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Start Examples</CardTitle>
          <CardDescription>
            See the REACT_QUERY_GUIDE.md for complete usage examples
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">📖 Complete Documentation</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Comprehensive guide with examples, best practices, and API
                reference
              </p>
              <Button asChild>
                <Link href="/REACT_QUERY_GUIDE.md" target="_blank">
                  View Guide
                </Link>
              </Button>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">🎯 Example Usage</h3>
              <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
                {`import { useUsers, useCreateUser } from '@/lib/react-query'

function UsersPage() {
  const { data: users, isLoading } = useUsers()
  const createMutation = useCreateUser()

  if (isLoading) return <div>Loading...</div>
  
  return (
    <div>
      {users?.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  )
}`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Highlights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-semibold">🏗️ Project Structure</h4>
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
              {`src/lib/react-query/
├── query-client.ts           # QueryClient configuration
├── react-query-provider.tsx  # Provider with streaming
├── api-client.ts              # Base API client
├── api/
│   ├── users.api.ts          # Users API functions
│   └── posts.api.ts          # Posts API functions
├── queries/
│   ├── users.queries.ts      # Users hooks
│   └── posts.queries.ts      # Posts hooks
└── hooks/
    └── use-prefetch.ts       # Custom prefetch hook`}
            </pre>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">⚙️ Configuration</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Server-side prefetching with HydrationBoundary</li>
              <li>Streaming hydration for better performance</li>
              <li>Separate QueryClient instances for server/browser</li>
              <li>
                1-minute default staleTime to prevent immediate refetching
              </li>
              <li>React Query DevTools in development mode</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">📚 Best Practices</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Query keys organized with factory pattern</li>
              <li>TypeScript types for all queries and mutations</li>
              <li>Automatic cache invalidation on mutations</li>
              <li>Optimistic updates with rollback on error</li>
              <li>Custom hooks for reusable query logic</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-4 border rounded-lg space-y-1">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
