/**
 * Collections Component
 * Main client component for collections page with filters, sorting, and pagination
 */

"use client";

import { useState, useEffect, useMemo } from "react";
import { CollectionCard } from "@/components/collections/CollectionCard";
import { CollectionGridSkeleton } from "@/components/collections/CollectionGridSkeleton";
import { CollectionGridEmpty } from "@/components/collections/CollectionGridEmpty";
import { FilterBar } from "./organisms/FilterBar";
import { FeaturedCarousel } from "./organisms/FeaturedCarousel";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useCollections } from "@/lib/api/collections";
// Note: metadata fetching moved to CollectionCard via useCollectionMetadata hook
import type { Collection, CollectionCategory } from "@/lib/types/collections";
import { CollectionCreated_OrderBy } from "@/lib/graphql/generated";

export function Collections() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [featuredCollections, setFeaturedCollections] = useState<Collection[]>(
    []
  );
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [category, setCategory] = useState<CollectionCategory>("All");
  const [trending, setTrending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [sortBy, setSortBy] = useState<
    "newest" | "volume-high" | "volume-low" | "popular"
  >("newest");

  // Fetch all collections from subgraph
  const {
    data: rawCollections,
    isLoading: isLoadingCollections,
    error: collectionsError,
  } = useCollections({
    orderBy: CollectionCreated_OrderBy.BlockTimestamp,
    orderDirection: "desc",
    first: 8,
  });
  console.log("Collections from useCollections hook:", rawCollections);

  // Map raw collections to lightweight collection objects.
  // Metadata (categories, imageUrl) will be fetched lazily by each CollectionCard using useCollectionMetadata.
  useEffect(() => {
    if (!rawCollections || rawCollections.length === 0) {
      setCollections([]);
      setFeaturedCollections([]);
      return;
    }

    const lightweight = rawCollections.map((c: any) => {
      return {
        ...c,
        // keep original avatarCollection CID/url for per-card metadata fetching
        categories: c.categories || [],
        imageUrl: c.imageUrl || undefined,
        bannerUrl: c.bannerUrl || undefined,
        totalItems: c.totalItems || 0,
        totalVolume: c.totalVolume || 0,
        verified: c.verified || false,
        featured: c.featured || false,
        trending: c.trending || false,
        creator:
          typeof c.creator === "string"
            ? { address: c.creator, name: c.creator, avatarUrl: "" }
            : c.creator,
      } as Collection;
    });

    setCollections(lightweight);
    setFeaturedCollections(lightweight.slice(0, 8));
  }, [rawCollections]);

  // Filter and sort collections
  const filteredCollections = useMemo(() => {
    let filtered = [...collections];

    // Filter by category
    if (category !== "All") {
      filtered = filtered.filter((collection) =>
        collection.categories?.includes(category)
      );
    }

    // Filter by trending
    if (trending) {
      filtered = filtered.filter((collection) => collection.trending);
    }

    // Filter by verified
    if (verified) {
      filtered = filtered.filter((collection) => collection.verified);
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
  }, [collections, category, trending, verified, sortBy]);

  // Handle filter reset
  const handleReset = () => {
    setCategory("All");
    setTrending(false);
    setVerified(false);
    setSortBy("newest");
  };

  const hasActiveFilters =
    category !== "All" || trending || verified || sortBy !== "newest";
  const isLoading = isLoadingCollections;

  return (
    <div className="space-y-8">
      {/* Featured Carousel */}
      {featuredCollections.length > 0 && (
        <FeaturedCarousel collections={featuredCollections} />
      )}

      {/* Filter Bar */}
      <FilterBar
        category={category}
        trending={trending}
        verified={verified}
        sortBy={sortBy}
        onCategoryChange={setCategory}
        onTrendingChange={setTrending}
        onVerifiedChange={setVerified}
        onSortChange={setSortBy}
        onReset={handleReset}
      />

      {/* Error State */}
      {(error || collectionsError) && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription className="flex items-center justify-between">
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
        <div className="text-center py-12">
          <CollectionGridEmpty />
          <p className="text-sm text-muted-foreground mt-4">
            {hasActiveFilters
              ? "No collections match your filters. Try adjusting them."
              : "No collections available yet. Check back later!"}
          </p>
          {hasActiveFilters && (
            <Button variant="outline" onClick={handleReset} className="mt-4">
              Clear All Filters
            </Button>
          )}
        </div>
      )}

      {/* Collections Grid */}
      {!isLoading && filteredCollections.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCollections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>

          {/* Collection Count */}
          <div className="text-center text-sm text-muted-foreground">
            Showing {filteredCollections.length} of {collections.length}{" "}
            collections
          </div>
        </>
      )}
    </div>
  );
}
