/**
 * NFT Marketplace Grid Component
 * Example implementation using useNFTFull hook
 * Built for Next.js 15 and React 19
 */

"use client";

import { useEnrichedNFT } from "@/hooks/useNFTFull";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import Link from "next/link";
import type { ItemListed } from "@/lib/graphql/generated";

/**
 * Individual NFT Card with enriched data
 */
function EnrichedNFTCard({ listing }: { listing: ItemListed }) {
  // Enrich the listing with NFT details and categories
  const enrichedNFT = useEnrichedNFT(listing);

  const priceInETH = (Number(enrichedNFT.price) / 1e18).toFixed(4);
  const isLoading =
    enrichedNFT.isLoadingDetails || enrichedNFT.isLoadingCategories;

  if (isLoading) {
    return (
      <Card className="overflow-hidden">
        <Skeleton className="aspect-square w-full" />
        <CardContent className="p-4 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Link
      href={`/nft/${enrichedNFT.tokenId}:${
        enrichedNFT.nftContract.split("0x")[1]
      }`}
    >
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        {/* NFT Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={enrichedNFT.imageUrl}
            alt={enrichedNFT.metadata?.name || `NFT #${enrichedNFT.tokenId}`}
            fill
            className="object-cover transition-transform group-hover:scale-110"
          />

          {/* Categories Badge */}
          {enrichedNFT.categories.length > 0 && (
            <div className="absolute top-3 left-3">
              <Badge
                variant="secondary"
                className="bg-background/80 backdrop-blur-sm"
              >
                {enrichedNFT.categories[0]}
              </Badge>
            </div>
          )}

          {/* For Sale Badge */}
          <div className="absolute top-3 right-3">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-lg">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
                For Sale
              </div>
            </Badge>
          </div>
        </div>

        {/* NFT Info */}
        <CardContent className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
              {enrichedNFT.metadata?.name || `NFT #${enrichedNFT.tokenId}`}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {enrichedNFT.metadata?.description || "No description"}
            </p>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="text-lg font-bold text-primary">{priceInETH} ETH</p>
            </div>
            {enrichedNFT.royaltyPercentage !== "0.00" && (
              <Badge variant="outline">{enrichedNFT.royaltyPercentage}%</Badge>
            )}
          </div>

          {/* Seller Info */}
          <div className="text-xs text-muted-foreground">
            Seller: {enrichedNFT.seller.slice(0, 6)}...
            {enrichedNFT.seller.slice(-4)}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

/**
 * Main Marketplace Grid Component
 */
interface NFTMarketplaceGridProps {
  listings: ItemListed[];
  viewMode?: "grid" | "large-grid";
}

export function NFTMarketplaceGrid({ listings, viewMode = "grid" }: NFTMarketplaceGridProps) {
  const gridClass = viewMode === "large-grid"
    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";

  if (listings.length === 0) {
    return (
      <Card className="p-12 text-center bg-card/50 backdrop-blur-sm">
        <div className="space-y-4">
          <div className="inline-flex p-4 rounded-full bg-primary/10">
            <svg
              className="h-12 w-12 text-primary"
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
          <div>
            <h3 className="text-2xl font-bold mb-2">No NFTs Listed</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              There are currently no NFTs available in the marketplace. Check
              back soon!
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Grid */}
      <div className={gridClass}>
        {listings.map((listing) => (
          <EnrichedNFTCard key={listing.listingId} listing={listing} />
        ))}
      </div>
    </div>
  );
}
