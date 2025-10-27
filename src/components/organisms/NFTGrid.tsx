/**
 * NFTGrid Organism Component
 * Responsive grid for displaying marketplace NFTs
 */

"use client";

import { MarketplaceNFTCard } from "@/app/marketplace/components/molecules/MarketplaceNFTCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import type { MarketplaceNFT } from "@/lib/types/marketplace";

interface NFTGridProps {
  nfts: MarketplaceNFT[];
  isLoading?: boolean;
  onLike?: (id: string) => void;
}

export function NFTGrid({ nfts, isLoading = false, onLike }: NFTGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <NFTCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (nfts.length === 0) {
    return (
      <Card className="border-2 border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16 px-4">
          <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No NFTs Found</h3>
          <p className="text-muted-foreground text-center max-w-md">
            We couldn&apos;t find any NFTs matching your search criteria. Try
            adjusting your filters or search terms.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {nfts.map((nft) => (
        <MarketplaceNFTCard key={nft.id} nft={nft} onLike={onLike} />
      ))}
    </div>
  );
}

/**
 * NFT Card Skeleton Component
 */
function NFTCardSkeleton() {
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
