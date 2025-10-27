// src/components/collections/CollectionCard.tsx

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Collection } from "@/lib/types/collections";
import Image from "next/image";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";
import { useQueryClient } from "@tanstack/react-query";

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: meta, isLoading } = useCollectionMetadata(
    collection.avatarCollection
  );

  // Prefetch metadata on hover/focus to improve perceived performance
  const prefetchMetadata = () => {
    if (!collection.avatarCollection) return;
    const key = ["collectionMetadata", collection.avatarCollection];
    // Use queryClient to prefetch the same query used by the hook
    queryClient.prefetchQuery({
      queryKey: key,
      queryFn: async () => {
        // We rely on the hook's queryFn (fetchCollectionMetadata). Importing it directly
        // would duplicate logic; prefetch will warm the cache for useCollectionMetadata.
        // Calling the same fetch function via the hook is handled by the prefetchQuery caller.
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

  // Format volume for display
  const formatVolume = (volume: number) => {
    if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K ETH`;
    }
    return `${volume} ETH`;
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
    <Card
      className={cn(
        "group cursor-pointer overflow-hidden rounded-2xl border bg-background shadow transition-transform hover:scale-[1.025] hover:shadow-lg",
        "flex flex-col"
      )}
      onClick={() => router.push(`/collections/${collection.symbol}`)}
      tabIndex={0}
      role="button"
      aria-label={`View collection ${collection.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ")
          router.push(`/collections/${collection.symbol}`);
      }}
      onPointerEnter={prefetchMetadata}
      onFocus={prefetchMetadata}
    >
      {/* Banner Image */}
      <div className="relative w-full aspect-[3/1] bg-muted">
        {meta?.imageUrl ? (
          <Image
            src={meta.imageUrl}
            alt={collection.name}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-purple-500/20">
            <span className="text-4xl font-bold text-muted-foreground/30">
              {collection.name.charAt(0)}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <CardContent className="flex flex-col gap-3 p-4">
        {/* Collection Name with Avatar */}
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            {creatorAvatar ? (
              <AvatarImage src={creatorAvatar} alt={creatorName} />
            ) : null}
            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-purple-500/20">
              {creatorName?.charAt(0)?.toUpperCase() ||
                creatorAddress?.slice(2, 4).toUpperCase() ||
                "?"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-base truncate">
              {collection.name}
            </div>
            <div className="text-xs text-muted-foreground truncate">
              {collection.symbol}
            </div>
          </div>
        </div>

        {/* Categories */}
        {meta?.categories && meta.categories.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {meta?.categories.slice(0, 3).map((category, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
          <div className="flex items-center gap-1">
            <span className="font-medium">{collection.totalItems || 0}</span>
            <span>items</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-medium">
              {formatVolume(collection.totalVolume || 0)}
            </span>
            <span>volume</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
