"use client";

import {
  useCategories,
  useCategory,
} from "@/lib/api/categories/categories.queries";
import type { Category } from "@/lib/api/categories/categories.api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";
import { useState } from "react";

export default function CategoriesDemo() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Fetch all categories (public API - no auth required)
  const { data: response, isLoading, error } = useCategories();

  // Extract and sort categories from response
  const categories =
    response?.data?.sort((a, b) => a.name.localeCompare(b.name)) || [];

  console.log("Categories response:", response);
  // Fetch single category details
  const { data: category, isLoading: categoryLoading } = useCategory(
    selectedId!,
    {
      enabled: !!selectedId,
    }
  );

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Categories API Demo</h1>
        <p className="text-muted-foreground">
          Public API - No authentication required. Demonstrating unified API
          client usage.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Categories List */}
        <Card>
          <CardHeader>
            <CardTitle>All Categories</CardTitle>
            <CardDescription>GET /api/categories</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : error ? (
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-4 w-4" />
                <p>Error: {error.message}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={selectedId === cat.id ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => setSelectedId(cat.id)}
                  >
                    <span className="font-medium">{cat.name}</span>
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Selected Category Details */}
        <Card>
          <CardHeader>
            <CardTitle>Category Details</CardTitle>
            <CardDescription>
              {selectedId
                ? `GET /api/categories/${selectedId}`
                : "Select a category"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!selectedId ? (
              <p className="text-muted-foreground text-center py-8">
                👈 Select a category to view details
              </p>
            ) : categoryLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            ) : category ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    ID
                  </label>
                  <p className="text-lg">{category.data.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Name
                  </label>
                  <p className="text-lg font-semibold">{category.data.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Description
                  </label>
                  <p className="text-sm">
                    {category.data.description || "No description"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Slug
                  </label>
                  <p className="text-sm">{category.data.slug}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Course Count
                  </label>
                  <p className="text-sm font-semibold">
                    {category.data.courseCount}
                  </p>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>

      {/* API Info */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>API Implementation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Query Hook Usage:</h3>
            <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto">
              {`const { data, isLoading, error } = useCategories();
const { data: category } = useCategory(id, { enabled: !!id });`}
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">API Client (Unified):</h3>
            <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto">
              {`import { api } from '@/lib/api-client';
const response = await api.get<Category>('/categories');`}
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Features:</h3>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Automatic caching with React Query</li>
              <li>Background refetching</li>
              <li>Optimistic updates</li>
              <li>No authentication required (public API)</li>
              <li>TypeScript type safety</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
