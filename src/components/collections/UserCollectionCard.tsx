/**
 * UserCollectionCard Component
 * Displays a collection card with owner-specific actions (Edit, Mint NFT)
 */

"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Edit, Plus, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Collection } from "@/lib/types/collections";
import Image from "next/image";

interface UserCollectionCardProps {
  collection: Collection;
  className?: string;
}

export function UserCollectionCard({
  collection,
  className,
}: UserCollectionCardProps) {
  const router = useRouter();

  const handleViewCollection = () => {
    router.push(`/collections/${collection.symbol}`);
  };

  const handleMintNFT = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/nft/mint`);
  };

  const handleEditCollection = (e: React.MouseEvent) => {
    e.stopPropagation();
    // TODO: Implement edit collection page
    console.log("Edit collection:", collection.collection);
  };

  const creatorAddress =
    typeof collection.creator === "string"
      ? collection.creator
      : collection.creator.address;

  return (
    <Card
      className={cn(
        "group cursor-pointer overflow-hidden rounded-2xl border bg-background shadow-sm transition-all hover:shadow-xl hover:scale-[1.02]",
        "flex flex-col",
        className
      )}
      onClick={handleViewCollection}
      tabIndex={0}
      role="button"
      aria-label={`View collection ${collection.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleViewCollection();
        }
      }}
    >
      {/* Banner Image - Larger aspect ratio for better visibility */}
      <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
        {collection.imageUrl ? (
          <Image
            src={collection.imageUrl}
            alt={collection.name}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-purple-600/20">
            <span className="text-5xl font-bold text-muted-foreground">
              {collection.symbol}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 right-3 flex gap-2 z-10">
          {collection.verified && (
            <Badge className="bg-blue-500/90 backdrop-blur-sm text-white shadow-lg">
              ✓ Verified
            </Badge>
          )}
          {collection.trending && (
            <Badge className="bg-orange-500/90 backdrop-blur-sm text-white shadow-lg">
              <TrendingUp className="w-3 h-3 mr-1" />
              Trending
            </Badge>
          )}
        </div>

        {/* Collection Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
          <h3 className="font-bold text-xl text-white drop-shadow-lg truncate">
            {collection.name}
          </h3>
          <p className="text-sm text-white/90 drop-shadow truncate">
            {collection.symbol}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <CardContent className="flex flex-col gap-3 py-2 px-5">
        {/* Categories */}
        <div className="flex flex-wrap gap-1.5">
          {collection.categories && collection.categories.length > 0 ? (
            collection.categories.map((cat, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs px-2.5 py-0.5 font-medium"
              >
                {cat}
              </Badge>
            ))
          ) : (
            <Badge variant="outline" className="text-xs px-2.5 py-0.5">
              Uncategorized
            </Badge>
          )}
        </div>

        {/* Description */}
        {collection.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {collection.description}
          </p>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 py-3 border-y">
          <div>
            <p className="text-muted-foreground text-xs mb-1">Max Supply</p>
            <p className="font-bold text-base">
              {parseInt(collection.maxSupply).toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground text-xs mb-1">Minted</p>
            <p className="font-bold text-base bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              {collection.totalItems || 0}
            </p>
          </div>
        </div>

        {/* Creator Info */}
        <div className="text-xs text-muted-foreground">
          <p className="truncate">
            Creator:{" "}
            <span className="font-mono">
              {creatorAddress.slice(0, 6)}...{creatorAddress.slice(-4)}
            </span>
          </p>
        </div>

        {/* Owner Actions */}
        <div className="flex pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 h-9"
            onClick={handleEditCollection}
            aria-label="Edit collection"
          >
            <Edit className="w-4 h-4 mr-1.5" />
            Edit
          </Button>
          {/* <Button
            size="sm"
            className="flex-1 h-9 bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-opacity"
            onClick={handleMintNFT}
            aria-label="Mint new NFT in this collection"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Mint NFT
          </Button> */}
        </div>
      </CardContent>
    </Card>
  );
}
