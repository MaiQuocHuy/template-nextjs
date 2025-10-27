/**
 * Marketplace Client Component
 * Handles client-side NFT data fetching and rendering
 * Built for Next.js 15 and React 19
 */

"use client";

import { useState, useMemo } from "react";
import { useNFTFull, useEnrichedNFT } from "@/hooks/useNFTFull";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Loader2, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SearchFilterBar } from "./SearchFilterBar";
import { NFTCard } from "./NFTCard";
import { motion } from "framer-motion";
import { FeaturedCollections } from "./FeaturedCollections";

type SortOption = "newest" | "oldest" | "price-low" | "price-high" | "popular";
type ViewMode = "grid" | "list";

export function MarketplaceClient() {
  const { listings, isLoading, error, totalCount } = useNFTFull({
    first: 1,
    skip: 0,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // Toggle category filter
  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Filter and sort listings
  const filteredAndSortedListings = useMemo(() => {
    if (!listings) return [];

    let filtered = [...listings];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (listing) =>
          listing.tokenId.toLowerCase().includes(query) ||
          listing.nftContract.toLowerCase().includes(query) ||
          listing.seller.toLowerCase().includes(query)
      );
    }

    // Filter by categories (will be implemented with enriched data)
    // if (selectedCategories.length > 0) {
    //   filtered = filtered.filter(listing =>
    //     selectedCategories.some(cat => listing.categories?.includes(cat))
    //   );
    // }

    // Sort listings
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return Number(b.blockTimestamp) - Number(a.blockTimestamp);
        case "oldest":
          return Number(a.blockTimestamp) - Number(b.blockTimestamp);
        case "price-low":
          return Number(a.price) - Number(b.price);
        case "price-high":
          return Number(b.price) - Number(a.price);
        case "popular":
          // For now, sort by newest - can be enhanced with view counts
          return Number(b.blockTimestamp) - Number(a.blockTimestamp);
        default:
          return 0;
      }
    });

    return filtered;
  }, [listings, searchQuery, selectedCategories, sortBy]);

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-12">
        {/* Featured Collections Skeleton */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
            <div className="space-y-2">
              <div className="h-6 w-48 bg-muted rounded animate-pulse" />
              <div className="h-4 w-64 bg-muted rounded animate-pulse" />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="aspect-[16/9] bg-muted animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-6 w-3/4 bg-muted rounded animate-pulse" />
                  <div className="h-4 w-1/2 bg-muted rounded animate-pulse" />
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* NFT Grid Skeleton */}
        <div className="space-y-6">
          <div className="h-11 bg-muted rounded animate-pulse" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="aspect-square bg-muted animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-3/4 bg-muted rounded animate-pulse" />
                  <div className="h-6 w-1/2 bg-muted rounded animate-pulse" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <Alert variant="destructive" className="max-w-2xl mx-auto">
        <AlertCircle className="h-5 w-5" />
        <AlertTitle className="text-lg font-semibold">
          Error Loading Marketplace
        </AlertTitle>
        <AlertDescription className="mt-2">
          {error.message || "Failed to load NFTs. Please try again later."}
        </AlertDescription>
      </Alert>
    );
  }

  // Empty state
  if (!listings || listings.length === 0) {
    return (
      <Card className="p-12 text-center">
        <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
          <svg
            className="h-12 w-12 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold mb-2">No NFTs Listed</h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          There are currently no NFTs listed for sale in the marketplace. Check
          back soon!
        </p>
        <Button onClick={() => window.location.reload()}>Refresh</Button>
      </Card>
    );
  }

  const gridClass =
    viewMode === "list"
      ? "grid gap-4"
      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  // Success state - render marketplace
  return (
    <div className="space-y-12">
      {/* Featured Collections Section */}
      <FeaturedCollections />

      <Separator className="my-8" />

      {/* NFT Listings Section */}
      <section className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              All NFTs
            </h2>
            <p className="text-muted-foreground mt-1">
              {filteredAndSortedListings.length}{" "}
              {filteredAndSortedListings.length === 1 ? "item" : "items"}{" "}
              available
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              className="h-10 w-10"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              className="h-10 w-10"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          resultsCount={filteredAndSortedListings.length}
        />

        {/* NFT Grid */}
        {filteredAndSortedListings.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={gridClass}
          >
            {filteredAndSortedListings.map((listing, index) => (
              <NFTListingCard
                key={listing.listingId}
                listing={listing}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-lg text-muted-foreground">
              No NFTs match your search criteria. Try adjusting your filters.
            </p>
          </Card>
        )}
      </section>
    </div>
  );
}

/**
 * NFT Listing Card with enriched data
 */
function NFTListingCard({ listing, index }: { listing: any; index: number }) {
  const enrichedNFT = useEnrichedNFT(listing);
  const priceInETH = (Number(enrichedNFT.price) / 1e18).toFixed(4);
  return (
    <NFTCard
      listingId={enrichedNFT.listingId}
      tokenId={enrichedNFT.tokenId}
      nftContract={enrichedNFT.nftContract}
      name={enrichedNFT.metadata?.name || `NFT #${enrichedNFT.tokenId}`}
      imageUrl={enrichedNFT.imageUrl}
      price={priceInETH}
      creator={enrichedNFT.creator}
      category={enrichedNFT.categories[0]}
      index={index}
    />
  );
}
