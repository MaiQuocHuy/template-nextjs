/**
 * Collection NFT Card Component
 * Displays individual NFT with details and actions
 */

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NFTData } from "@/hooks/useCollectionNFTs";
import { useNFTMetadata } from "@/hooks/nfts/metadata/useNFTMetadata";
import { ItemListed } from "@/lib/graphql/generated";

interface CollectionNFTCardProps {
  nft: NFTData;
  collectionAddress: string;
  listing?: ItemListed;
}

export function CollectionNFTCard({
  nft,
  collectionAddress,
  listing,
}: CollectionNFTCardProps) {
  // Use secure custom hook for metadata fetching
  const { metadata, imageUrl, isLoading } = useNFTMetadata(
    nft.tokenURI,
    "/placeholder-nft.jpg"
  );

  console.log("NFT ImageURl:", imageUrl);

  const nftName = metadata?.name || `NFT #${nft.tokenId}`;

  // Calculate price in ETH if listing exists
  const priceInETH = listing ? (Number(listing.price) / 1e18).toFixed(4) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
        <CardContent className="p-0">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={imageUrl}
              alt={nftName}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                <Button
                  asChild
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <Link
                    href={`/nft/${nft.tokenId}:${
                      collectionAddress.split("0x")[1]
                    }`}
                  >
                    View Details
                  </Link>
                </Button>
              </div>
            </div>

            {/* Token ID Badge */}
            <div className="absolute top-3 left-3">
              <Badge
                variant="secondary"
                className="bg-background/80 backdrop-blur-sm"
              >
                #{nft.tokenId}
              </Badge>
            </div>

            {/* Listed for Sale Badge */}
            {listing && (
              <div className="absolute top-3 right-3">
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-lg">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    For Sale
                  </div>
                </Badge>
              </div>
            )}

            {/* Royalty Badge - moved below if listed */}
            {nft.royaltyPercentage > 0 && !listing && (
              <div className="absolute top-3 right-3">
                <Badge className="bg-purple-500/80 backdrop-blur-sm text-white border-0">
                  {nft.royaltyPercentage}% Royalty
                </Badge>
              </div>
            )}
          </div>

          {/* NFT Info */}
          <div className="p-4 space-y-3">
            {/* Name */}
            <div>
              <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                {nftName}
              </h3>
              {priceInETH && (
                <p className="text-sm font-semibold text-primary mt-1">
                  {priceInETH} ETH
                </p>
              )}
            </div>

            {/* Owner Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={`https://avatar.vercel.sh/${nft.owner}`} />
                  <AvatarFallback className="text-xs">
                    {nft.owner.slice(2, 4).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Owner</p>
                  <p className="text-sm font-medium truncate">
                    {nft.owner.slice(0, 6)}...{nft.owner.slice(-4)}
                  </p>
                </div>
              </div>
            </div>

            {/* Creator Info */}
            <div className="pt-3 border-t border-border/50">
              <div className="flex items-center gap-2">
                <Avatar className="h-5 w-5">
                  <AvatarImage
                    src={`https://avatar.vercel.sh/${nft.creator}`}
                  />
                  <AvatarFallback className="text-xs">
                    {nft.creator.slice(2, 4).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xs text-muted-foreground">Creator</p>
                  <p className="text-xs font-medium">
                    {nft.creator.slice(0, 6)}...{nft.creator.slice(-4)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
