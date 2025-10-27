/**
 * FeaturedCarousel Organism
 * Auto-play carousel for featured collections using shadcn/ui Carousel
 */

"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Collection } from "@/lib/types/collections";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";
import { useQueryClient } from "@tanstack/react-query";

interface FeaturedCarouselProps {
  collections: Collection[];
}

interface FeaturedCardProps {
  collection: Collection;
}

/**
 * Individual featured collection card with lazy metadata loading
 */
function FeaturedCard({ collection }: FeaturedCardProps) {
  const queryClient = useQueryClient();
  console.log("Rendering FeaturedCard for collection:", collection);
  const { data: meta } = useCollectionMetadata(collection.avatarCollection);
  console.log(
    `Metadata for collection ${collection.name} (${collection.symbol}):`,
    meta
  );
  // Prefetch metadata on hover/focus to improve perceived performance
  const prefetchMetadata = () => {
    if (!collection.avatarCollection) return;
    const key = ["collectionMetadata", collection.avatarCollection];
    queryClient.prefetchQuery({
      queryKey: key,
      queryFn: async () => {
        const mod = await import("@/lib/utils/pinata-metadata");
        const { fetchCollectionMetadata } = mod;
        const result = await fetchCollectionMetadata(
          collection.avatarCollection
        );
        return {
          categories: result.categories,
          imageUrl: result.imageUrl,
          bannerUrl: result.imageUrl,
        };
      },
    });
  };

  // Handle creator as string or object
  const creatorAddress =
    typeof collection.creator === "string"
      ? collection.creator
      : collection.creator.address;
  const creatorName =
    typeof collection.creator === "object"
      ? collection.creator.name || creatorAddress
      : creatorAddress;
  const creatorAvatar =
    typeof collection.creator === "object"
      ? collection.creator.avatarUrl
      : undefined;

  return (
    <Link
      href={`/collections/${collection.symbol}`}
      className="block h-full"
      onPointerEnter={prefetchMetadata}
      onFocus={prefetchMetadata}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-primary/20 h-full flex flex-col">
        {/* Fixed height image container */}
        <div className="relative w-full h-48 bg-muted">
          {meta?.imageUrl || collection.bannerUrl || collection.imageUrl ? (
            <Image
              src={
                meta?.imageUrl ||
                collection.bannerUrl ||
                collection.imageUrl ||
                ""
              }
              alt={collection.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-purple-500/20">
              <span className="text-6xl font-bold text-muted-foreground/30">
                {collection.name.charAt(0)}
              </span>
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Badges */}
          <Badge className="absolute top-3 right-3 bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg">
            ⭐ Featured
          </Badge>
          {collection.verified && (
            <Badge className="absolute top-3 left-3 bg-blue-500/90 backdrop-blur-sm text-white">
              ✓ Verified
            </Badge>
          )}
          {collection.trending && (
            <Badge className="absolute bottom-3 left-3 bg-orange-500/90 backdrop-blur-sm text-white">
              🔥 Trending
            </Badge>
          )}
        </div>

        {/* Content - flexible height */}
        <CardContent className="p-4 flex-1 flex flex-col">
          {/* Collection info */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg truncate">{collection.name}</h3>
              <p className="text-sm text-muted-foreground truncate">
                by {creatorName.slice(0, 6)}...
                {creatorName.slice(-4)}
              </p>
            </div>
          </div>

          {/* Categories - use metadata from hook */}
          {meta?.categories && meta.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {meta.categories.slice(0, 2).map((category, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
                >
                  {category}
                </span>
              ))}
            </div>
          )}

          {/* Stats - pushed to bottom */}
          <div className="flex justify-between text-sm pt-3 border-t mt-auto">
            <div>
              <p className="text-muted-foreground text-xs">Items</p>
              <p className="font-bold text-base">
                {(collection.totalItems || 0).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-xs">Volume</p>
              <p className="font-bold text-base bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                {collection.totalVolume || 0} ETH
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function FeaturedCarousel({ collections }: FeaturedCarouselProps) {
  const plugin = React.useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  if (collections.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Featured Collections
        </h2>
        <p className="text-muted-foreground mt-2">
          Handpicked by our curators - Trending now
        </p>
      </div>

      {/* Carousel */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {collections.map((collection) => (
            <CarouselItem
              key={collection.id}
              className="pl-2 md:pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <FeaturedCard collection={collection} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2 h-10 w-10 bg-background/95 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground shadow-lg transition-all" />
        <CarouselNext className="right-2 h-10 w-10 bg-background/95 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground shadow-lg transition-all" />
      </Carousel>
    </div>
  );
}
