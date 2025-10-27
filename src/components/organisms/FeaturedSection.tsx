/**
 * FeaturedSection Organism Component
 * Showcase featured NFTs at the top of marketplace
 */

"use client";

import { Sparkles } from "lucide-react";
import { MarketplaceNFTCard } from "@/app/marketplace/components/molecules/MarketplaceNFTCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import type { MarketplaceNFT } from "@/lib/types/marketplace";

interface FeaturedSectionProps {
  nfts: MarketplaceNFT[];
  isLoading?: boolean;
  onLike?: (id: string) => void;
}

export function FeaturedSection({
  nfts,
  isLoading = false,
  onLike,
}: FeaturedSectionProps) {
  if (isLoading) {
    return (
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-6" />
          <Skeleton className="h-8 w-40" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <FeaturedCardSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (nfts.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Sparkles className="h-6 w-6 text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text" />
          <Sparkles className="absolute inset-0 h-6 w-6 text-indigo-600 animate-pulse" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Featured NFTs
        </h2>
      </div>

      {/* Featured NFTs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {nfts.map((nft) => (
          <MarketplaceNFTCard key={nft.id} nft={nft} onLike={onLike} />
        ))}
      </div>
    </section>
  );
}

/**
 * Featured Card Skeleton Component
 */
function FeaturedCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <CardContent className="p-4 space-y-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-full" />
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="h-5 w-16" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
}
