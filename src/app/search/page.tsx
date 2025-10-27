/**
 * Search Page
 * Dynamic NFT search page with URL-based query parameters
 */

import type { Metadata } from "next";
import { Suspense } from "react";
import { search } from "@/lib/api/search";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { SearchType, SearchResult } from "@/lib/types/search";
import { SearchForm } from "./components/organisms/SearchForm";

// Generate metadata
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; type?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const query = params.query || "";
  const type = (params.type as SearchType) || "nft";

  const title = query
    ? `Search: ${query} - ${
        type === "nft"
          ? "NFTs"
          : type === "collection"
            ? "Collections"
            : "Users"
      }`
    : "Search NFT Marketplace";

  const description = query
    ? `Search results for "${query}" in ${
        type === "nft"
          ? "NFTs"
          : type === "collection"
            ? "Collections"
            : "Users"
      }`
    : "Search for NFTs, collections, and users on our marketplace";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

// Search loading component
function SearchLoading() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Search Bar Skeleton */}
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-14 w-full rounded-full" />
      </div>

      {/* Tabs Skeleton */}
      <div className="flex gap-2">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>

      {/* Results Skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="aspect-square w-full" />
              <CardContent className="p-4 space-y-3">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// Main search page
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; type?: string }>;
}) {
  const params = await searchParams;
  const query = params.query || "";
  const type = (params.type as SearchType) || "nft";

  // Fetch initial search results if query exists
  let initialResults: SearchResult[] = [];
  let initialTotal = 0;

  if (query) {
    try {
      const response = await search(query, type);
      initialResults = response.results;
      initialTotal = response.total;
    } catch (error) {
      console.error("Search error:", error);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50/30 dark:from-slate-950 dark:via-purple-950/30 dark:to-blue-950/30">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Discover NFTs
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search for NFTs, collections, and creators across the marketplace
          </p>
        </div>

        {/* Search Component */}
        <Suspense fallback={<SearchLoading />}>
          <SearchForm
            initialQuery={query}
            initialType={type}
            initialResults={initialResults}
            initialTotal={initialTotal}
          />
        </Suspense>
      </div>
    </main>
  );
}
