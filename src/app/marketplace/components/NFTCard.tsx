/**
 * NFT Card Component
 * Reusable card for displaying individual NFTs
 * Built for Next.js 15 and React 19
 */

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface NFTCardProps {
  listingId: string;
  tokenId: string;
  nftContract: string;
  name: string;
  imageUrl: string;
  price: string; // in ETH
  creator: string;
  isLiked?: boolean;
  category?: string;
  index?: number;
}

export function NFTCard({
  listingId,
  tokenId,
  nftContract,
  name,
  imageUrl,
  price,
  creator,
  isLiked = false,
  category,
  index = 0,
}: NFTCardProps) {
  const [liked, setLiked] = useState(isLiked);
  const slug = `${tokenId}:${nftContract.split("0x")[1]}`;
  console.log("Rendering NFTCard for:", name, slug, imageUrl);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group"
    >
      <Card className="overflow-hidden border-2 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2">
        {/* NFT Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-muted to-muted/50">
          <Link href={`/nft/${slug}`}>
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </Link>

          {/* Overlay with Actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute bottom-3 left-3 right-3 flex gap-2">
              <Button
                size="sm"
                className="flex-1 bg-primary/90 hover:bg-primary shadow-lg"
                asChild
              >
                <Link href={`/nft/${slug}`}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Buy Now
                </Link>
              </Button>
            </div>
          </div>

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all hover:scale-110 hover:bg-background"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                liked ? "fill-red-500 text-red-500" : "text-muted-foreground"
              }`}
            />
          </button>

          {/* Category Badge */}
          {category && (
            <div className="absolute top-3 left-3">
              <Badge
                variant="secondary"
                className="bg-background/80 backdrop-blur-sm"
              >
                {category}
              </Badge>
            </div>
          )}

          {/* For Sale Badge */}
          <div className="absolute bottom-3 left-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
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
          {/* Title */}
          <Link href={`/nft/${slug}`}>
            <h3 className="text-lg font-bold truncate group-hover:text-primary transition-colors">
              {name}
            </h3>
          </Link>

          {/* Price and Creator */}
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="text-lg font-bold text-primary">{price} ETH</p>
            </div>

            {/* Creator Avatar */}
            <Avatar className="h-10 w-10 ring-2 ring-background ring-offset-2">
              <AvatarImage src={`https://avatar.vercel.sh/${creator}`} />
              <AvatarFallback className="text-xs">
                {creator.slice(2, 4).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Creator Info */}
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground">Creator</p>
            <p className="text-sm font-medium truncate">
              {creator.slice(0, 6)}...{creator.slice(-4)}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
