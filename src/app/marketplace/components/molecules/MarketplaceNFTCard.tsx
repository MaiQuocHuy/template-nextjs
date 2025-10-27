/**
 * MarketplaceNFTCard Molecule Component
 * Card displaying NFT information in marketplace grid
 */

"use client";

import { Heart, Eye, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PriceTag } from "@/components/atoms/PriceTag";
import { CategoryBadge } from "@/components/atoms/CategoryBadge";
import type { MarketplaceNFT } from "@/lib/types/marketplace";

interface MarketplaceNFTCardProps {
  nft: MarketplaceNFT;
  onLike?: (id: string) => void;
}

export function MarketplaceNFTCard({ nft, onLike }: MarketplaceNFTCardProps) {
  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onLike?.(nft.id);
  };

  return (
    <Link href={`/nft/${nft.id}`} className="block group">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/50 hover:border-primary/50">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={nft.image}
            alt={nft.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Featured Badge */}
          {nft.featured && (
            <div className="absolute top-3 left-3 z-10">
              <Badge className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white border-0">
                <Sparkles className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 right-3 z-10">
            <CategoryBadge category={nft.category} />
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Stats Overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleLike}
              className="flex items-center gap-1 text-sm hover:text-pink-400 transition-colors"
            >
              <Heart className="h-4 w-4" />
              <span>{nft.likes}</span>
            </button>
            <div className="flex items-center gap-1 text-sm">
              <Eye className="h-4 w-4" />
              <span>{nft.views}</span>
            </div>
          </div>
        </div>

        {/* Card Content */}
        <CardContent className="p-4 space-y-3">
          {/* Collection Name */}
          <p className="text-xs text-muted-foreground font-medium">
            {nft.collection.name}
          </p>

          {/* NFT Name */}
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {nft.name}
          </h3>

          {/* Price and Owner */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Price</p>
              <PriceTag price={nft.price} size="sm" variant="gradient" />
            </div>

            {/* Owner Avatar */}
            {nft.owner.avatar && (
              <div className="flex flex-col items-end">
                <p className="text-xs text-muted-foreground mb-1">Owner</p>
                <div className="relative h-8 w-8 rounded-full overflow-hidden border-2 border-border">
                  <Image
                    src={nft.owner.avatar}
                    alt={nft.owner.name || "Owner"}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Owner Name (if available) */}
          {nft.owner.name && (
            <p className="text-xs text-muted-foreground truncate">
              by {nft.owner.name}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
