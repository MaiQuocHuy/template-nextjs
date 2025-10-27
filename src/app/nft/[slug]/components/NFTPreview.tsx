/**
 * NFTPreview Component
 * Displays NFT details including image, title, creator, collection, and listing status
 */

"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingBag, ImageIcon, TrendingUp } from "lucide-react";

export interface NFTPreviewData {
  id: string;
  title: string;
  image: string;
  price: string;
  creator: {
    name: string;
    avatar: string;
  };
  collection?: {
    name: string;
    avatar: string;
    floorPrice?: string;
  };
  listed?: boolean;
}

interface NFTPreviewProps {
  nft: NFTPreviewData;
}

export function NFTPreview({ nft }: NFTPreviewProps) {
  return (
    <Card className="overflow-hidden border-2 shadow-lg">
      {/* NFT Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
        <Image
          src={nft.image}
          alt={nft.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />

        {/* Listing Status Badge */}
        <div className="absolute right-4 top-4">
          {nft.listed ? (
            <Badge className="gap-1.5 bg-gradient-to-r from-green-500 to-emerald-500 px-3 py-1.5 text-white shadow-lg">
              <ShoppingBag className="h-3.5 w-3.5" />
              Listed for Sale
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className="gap-1.5 bg-gray-900/80 px-3 py-1.5 text-white backdrop-blur-sm"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Not Listed
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="space-y-6 p-6">
        {/* NFT Title */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {nft.title}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Token ID: #{nft.id}
          </p>
        </div>

        {/* Creator Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-primary/20">
              <AvatarImage src={nft.creator.avatar} alt={nft.creator.name} />
              <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                {nft.creator.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Creator
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {nft.creator.name}
              </p>
            </div>
          </div>

          {/* Current Price */}
          <div className="text-right">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Current Price
            </p>
            <p className="text-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {nft.price} ETH
            </p>
          </div>
        </div>

        {/* Collection Info */}
        {nft.collection && (
          <div className="rounded-lg border bg-gradient-to-br from-gray-50 to-gray-100 p-4 dark:from-gray-800/50 dark:to-gray-900/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 border-2 border-primary/30">
                  <AvatarImage
                    src={nft.collection.avatar}
                    alt={nft.collection.name}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                    {nft.collection.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Collection
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {nft.collection.name}
                  </p>
                </div>
              </div>

              {/* Floor Price */}
              {nft.collection.floorPrice && (
                <div className="text-right">
                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <TrendingUp className="h-3 w-3" />
                    Floor Price
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {nft.collection.floorPrice} ETH
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Loading skeleton for NFT Preview
export function NFTPreviewSkeleton() {
  return (
    <Card className="overflow-hidden border-2 shadow-lg">
      {/* Image Skeleton */}
      <Skeleton className="aspect-square w-full" />

      <CardContent className="space-y-6 p-6">
        {/* Title Skeleton */}
        <div>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="mt-2 h-4 w-1/4" />
        </div>

        {/* Creator Skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div>
              <Skeleton className="h-3 w-12" />
              <Skeleton className="mt-1 h-4 w-24" />
            </div>
          </div>
          <div className="text-right">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="mt-1 h-6 w-20" />
          </div>
        </div>

        {/* Collection Skeleton */}
        <div className="rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div>
                <Skeleton className="h-3 w-16" />
                <Skeleton className="mt-1 h-4 w-32" />
              </div>
            </div>
            <div className="text-right">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="mt-1 h-4 w-20" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
