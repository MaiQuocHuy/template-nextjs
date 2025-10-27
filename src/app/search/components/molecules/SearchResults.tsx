/**
 * SearchResults Organism Component
 * Renders search results based on type with loading and empty states
 */

"use client";

import { MarketplaceNFTCard } from "@/app/marketplace/components/molecules/MarketplaceNFTCard";
import { UserCard } from "@/components/molecules/UserCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Search as SearchIcon } from "lucide-react";
import type { SearchType, SearchResult } from "@/lib/types/search";
import type { MarketplaceNFT } from "@/lib/types/marketplace";
import type { CollectionResult, UserResult } from "@/lib/types/search";
import { CollectionCard } from "@/components/molecules/CollectionCard";

interface SearchResultsProps {
  results: SearchResult[];
  type: SearchType;
  query: string;
  isLoading?: boolean;
}

export function SearchResults({
  results,
  type,
  query,
  isLoading = false,
}: SearchResultsProps) {
  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        {type === "user" ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-48" />
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex gap-4">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-20" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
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
        )}
      </div>
    );
  }

  // Empty state
  if (results.length === 0) {
    return (
      <div className="py-16">
        <Card className="border-2 border-dashed max-w-2xl mx-auto">
          <CardContent className="flex flex-col items-center justify-center py-16 px-4">
            <div className="relative mb-6">
              <SearchIcon className="h-16 w-16 text-muted-foreground" />
              <AlertCircle className="absolute -bottom-1 -right-1 h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">No results found</h3>
            <p className="text-muted-foreground text-center max-w-md mb-6">
              We couldn&apos;t find any{" "}
              {type === "nft"
                ? "NFTs"
                : type === "collection"
                ? "collections"
                : "users"}{" "}
              matching &quot;{query}&quot;. Try adjusting your search terms or
              filters.
            </p>
            <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
              <p className="font-medium">Suggestions:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Check your spelling</li>
                <li>Try more general keywords</li>
                <li>Try different search type</li>
                <li>
                  Browse trending{" "}
                  {type === "nft"
                    ? "NFTs"
                    : type === "collection"
                    ? "collections"
                    : "users"}
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Results title
  const title = `${results.length} result${
    results.length !== 1 ? "s" : ""
  } for "${query}"`;

  // Render results based on type
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{title}</h2>

      {type === "nft" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((result) => {
            const nft = result as MarketplaceNFT;
            return <MarketplaceNFTCard key={nft.id} nft={nft} />;
          })}
        </div>
      )}

      {type === "collection" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((result) => {
            const collection = result as CollectionResult;
            return (
              <CollectionCard key={collection.id} collection={collection} />
            );
          })}
        </div>
      )}

      {type === "user" && (
        <div className="space-y-3">
          {results.map((result) => (
            <UserCard
              key={(result as UserResult).address}
              user={result as UserResult}
            />
          ))}
        </div>
      )}
    </div>
  );
}
