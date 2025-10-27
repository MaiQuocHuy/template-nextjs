/**
 * Marketplace Component
 * Client-side wrapper for marketplace with state management
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { FeaturedSection } from "@/components/organisms/FeaturedSection";
import { FilterBar } from "@/components/organisms/FilterBar";
import { NFTGrid } from "@/components/organisms/NFTGrid";
import type {
  MarketplaceNFT,
  MarketplaceFilters,
} from "@/lib/types/marketplace";

interface MarketplaceProps {
  initialFeatured: MarketplaceNFT[];
  initialNFTs: MarketplaceNFT[];
  categories: Array<{ name: string; count: number }>;
}

const DEFAULT_FILTERS: MarketplaceFilters = {
  search: "",
  category: "all",
  priceRange: "all",
  sortBy: "newest",
};

export function Marketplace({
  initialFeatured,
  initialNFTs,
  categories,
}: MarketplaceProps) {
  const [filters, setFilters] = useState<MarketplaceFilters>(DEFAULT_FILTERS);
  const [filteredNFTs, setFilteredNFTs] =
    useState<MarketplaceNFT[]>(initialNFTs);
  const [isFiltering, setIsFiltering] = useState(false);

  // Filter NFTs based on current filters
  const applyFilters = useCallback(() => {
    setIsFiltering(true);

    // Simulate API delay for realistic feel
    setTimeout(() => {
      let result = [...initialNFTs];

      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        result = result.filter(
          (nft) =>
            nft.name.toLowerCase().includes(searchLower) ||
            nft.collection.name.toLowerCase().includes(searchLower) ||
            nft.creator.name.toLowerCase().includes(searchLower)
        );
      }

      // Category filter
      if (filters.category && filters.category !== "all") {
        result = result.filter((nft) => nft.category === filters.category);
      }

      // Price range filter
      if (filters.priceRange && filters.priceRange !== "all") {
        if (filters.priceRange === "10") {
          result = result.filter((nft) => parseFloat(nft.price) >= 10);
        } else {
          const [min, max] = filters.priceRange.split("-").map(Number);
          result = result.filter((nft) => {
            const price = parseFloat(nft.price);
            return price >= min && price <= max;
          });
        }
      }

      // Sort
      switch (filters.sortBy) {
        case "newest":
          result.sort(
            (a, b) =>
              new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime()
          );
          break;
        case "price-low":
          result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
          break;
        case "price-high":
          result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
          break;
        case "popular":
          result.sort((a, b) => b.likes - a.likes);
          break;
      }

      setFilteredNFTs(result);
      setIsFiltering(false);
    }, 300);
  }, [filters, initialNFTs]);

  // Apply filters when they change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Handle filter changes
  const handleFilterChange = (newFilters: Partial<MarketplaceFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  // Reset filters
  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  // Handle like action
  const handleLike = (id: string) => {
    // In a real app, this would call an API
    console.log("Liked NFT:", id);
    // Could show toast notification here
  };

  return (
    <div className="space-y-12">
      {/* Featured Section */}
      <FeaturedSection nfts={initialFeatured} onLike={handleLike} />

      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
        categories={categories}
        resultCount={filteredNFTs.length}
      />

      {/* NFT Grid */}
      <NFTGrid
        nfts={filteredNFTs}
        isLoading={isFiltering}
        onLike={handleLike}
      />
    </div>
  );
}
