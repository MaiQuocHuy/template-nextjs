/**
 * ProfileCollections Client Component
 * Displays user's collections with sorting, filtering, and state management
 */

"use client";

import * as React from "react";
import { useState, useCallback, useEffect } from "react";
import { UserCollectionCard } from "@/components/collections/UserCollectionCard";
import { CollectionGridSkeleton } from "@/components/collections/CollectionGridSkeleton";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Plus, FolderOpen } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Collection, CollectionCategory } from "@/lib/types/collections";
import { useCollections } from "@/lib/api/collections";
import { useAccount } from "wagmi";
import { fetchCollectionMetadata } from "@/lib/utils/pinata-metadata";
import { getIPFSImageUrl } from "@/lib/utils/ipfs-fetcher";
import { CollectionCreated_OrderBy } from "@/lib/graphql/generated";

type SortOption = "newest" | "volume-high" | "volume-low" | "popular";

export function ProfileCollections() {
  const router = useRouter();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoadingMetadata, setIsLoadingMetadata] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<CollectionCategory>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const { address } = useAccount();
  const {
    data: rawCollections,
    isLoading: isLoadingCollections,
    error: collectionsError,
  } = useCollections({
    where: { creator: address?.toLowerCase() },
    orderBy: CollectionCreated_OrderBy.BlockTimestamp,
    orderDirection: "desc",
    first: 8,
  });

  // Fetch metadata for each collection
  useEffect(() => {
    async function enrichCollectionsWithMetadata() {
      if (!rawCollections || rawCollections.length === 0) {
        setCollections([]);
        return;
      }

      setIsLoadingMetadata(true);
      setError(null);

      try {
        const enrichedCollections = await Promise.all(
          rawCollections.map(async (collection: any) => {
            try {
              // Fetch Pinata metadata including categories
              const { metadata, categories, imageUrl } =
                await fetchCollectionMetadata(collection.avatarCollection);

              console.log(`✅ Fetched metadata for ${collection.name}:`, {
                categories,
                metadata,
              });

              return {
                ...collection,
                categories,
                imageUrl,
                // Add additional metadata if available
                totalItems: 0, // Can be fetched from subgraph if needed
                totalVolume: 0,
                verified: false,
                featured: false,
                trending: false,
              } as Collection;
            } catch (error) {
              console.error(
                `❌ Error fetching metadata for collection ${collection.name}:`,
                error
              );
              // Return collection without metadata if fetch fails
              return {
                ...collection,
                categories: [],
                imageUrl: getIPFSImageUrl(
                  collection.avatarCollection.split("/").pop() || ""
                ),
              } as Collection;
            }
          })
        );

        setCollections(enrichedCollections);
      } catch (error) {
        console.error("Error enriching collections:", error);
        setError(
          error instanceof Error ? error.message : "Failed to load collections"
        );
      } finally {
        setIsLoadingMetadata(false);
      }
    }

    enrichCollectionsWithMetadata();
  }, [rawCollections]);

  // Filter and sort collections
  const filteredCollections = React.useMemo(() => {
    let filtered = [...collections];

    // Filter by category
    if (category !== "All") {
      filtered = filtered.filter((collection) =>
        collection.categories?.includes(category)
      );
    }

    // Sort collections
    switch (sortBy) {
      case "newest":
        filtered.sort(
          (a, b) => parseInt(b.blockTimestamp) - parseInt(a.blockTimestamp)
        );
        break;
      case "volume-high":
        filtered.sort((a, b) => (b.totalVolume || 0) - (a.totalVolume || 0));
        break;
      case "volume-low":
        filtered.sort((a, b) => (a.totalVolume || 0) - (b.totalVolume || 0));
        break;
      case "popular":
        filtered.sort((a, b) => (b.totalItems || 0) - (a.totalItems || 0));
        break;
    }

    return filtered;
  }, [collections, category, sortBy]);

  // Reset filters
  const handleReset = () => {
    setCategory("All");
    setSortBy("newest");
  };

  const handleCreateCollection = () => {
    router.push("/collections/create");
  };

  const hasActiveFilters = category !== "All" || sortBy !== "newest";
  const isLoading = isLoadingCollections || isLoadingMetadata;

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Collections</h1>
          <p className="text-muted-foreground mt-1">
            Manage and view your NFT collections
          </p>
        </div>
        <Button
          onClick={handleCreateCollection}
          className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Collection
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex gap-4 flex-1 flex-wrap">
          {/* Category Filter */}
          <Select
            value={category}
            onValueChange={(value) => setCategory(value as CollectionCategory)}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Categories</SelectItem>
              <SelectItem value="Art">Art</SelectItem>
              <SelectItem value="Photography">Photography</SelectItem>
              <SelectItem value="Gaming">Gaming</SelectItem>
              <SelectItem value="Music">Music</SelectItem>
              <SelectItem value="Sports">Sports</SelectItem>
              <SelectItem value="Utility">Utility</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort Filter */}
          <Select
            value={sortBy}
            onValueChange={(value) => setSortBy(value as SortOption)}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="volume-high">Highest Volume</SelectItem>
              <SelectItem value="volume-low">Lowest Volume</SelectItem>
              <SelectItem value="popular">Most Items</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset Button */}
          {hasActiveFilters && (
            <Button variant="outline" onClick={handleReset}>
              Reset Filters
            </Button>
          )}
        </div>

        {/* Collection Count */}
        <div className="text-sm text-muted-foreground">
          {filteredCollections.length}{" "}
          {filteredCollections.length === 1 ? "collection" : "collections"}
        </div>
      </div>

      {/* Error State */}
      {(error || collectionsError) && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            <span>
              {error ||
                (collectionsError instanceof Error
                  ? collectionsError.message
                  : "Failed to load collections")}
            </span>
          </AlertDescription>
        </Alert>
      )}

      {/* Loading State */}
      {isLoading && <CollectionGridSkeleton />}

      {/* Empty State */}
      {!isLoading && !error && filteredCollections.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="rounded-full bg-muted p-6 mb-4">
            <FolderOpen className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No collections yet</h3>
          <p className="text-muted-foreground mb-6 max-w-md">
            {hasActiveFilters
              ? "No collections match your filters. Try adjusting them or create a new collection."
              : "You haven't created any collections yet. Start by creating your first collection!"}
          </p>
          <div className="flex gap-3">
            {hasActiveFilters && (
              <Button variant="outline" onClick={handleReset}>
                Clear Filters
              </Button>
            )}
            <Button
              onClick={handleCreateCollection}
              className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Collection
            </Button>
          </div>
        </div>
      )}

      {/* Collections Grid */}
      {!isLoading && !error && filteredCollections.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCollections.map((collection) => (
            <UserCollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      )}
    </div>
  );
}
