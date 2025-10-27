/**
 * Featured Collections Component
 * Displays featured NFT collections with cover images
 * Built for Next.js 15 and React 19
 */

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { useCollections } from "@/lib/api/collections";
import { CollectionCreated_OrderBy } from "@/lib/graphql/generated";
import { useEffect, useState, useMemo } from "react";
import type { Collection as CollectionType } from "@/lib/types/collections";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";

interface FeaturedCollectionsProps {
  limit?: number;
}

export function FeaturedCollections({ limit = 3 }: FeaturedCollectionsProps) {
  // Fetch collections from subgraph
  const {
    data: rawCollections,
    isLoading,
    error,
  } = useCollections({
    orderBy: CollectionCreated_OrderBy.BlockTimestamp,
    orderDirection: "desc",
    first: limit,
  });

  const [collections, setCollections] = useState<CollectionType[]>([]);

  // Map raw collections to lightweight collection objects
  useEffect(() => {
    if (!rawCollections || rawCollections.length === 0) {
      setCollections([]);
      return;
    }

    const lightweight = rawCollections.map((c: any) => {
      return {
        ...c,
        categories: c.categories || [],
        imageUrl: c.imageUrl || undefined,
        bannerUrl: c.bannerUrl || undefined,
        totalItems: c.totalItems || 0,
        totalVolume: c.totalVolume || 0,
        verified: c.verified || false,
        featured: c.featured || false,
        trending: c.trending || false,
        creator:
          typeof c.creator === "string"
            ? { address: c.creator, name: c.creator, avatarUrl: "" }
            : c.creator,
      } as CollectionType;
    });

    setCollections(lightweight);
  }, [rawCollections]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Loader2 className="h-10 w-10 text-primary animate-spin" />
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Collections
            </h2>
            <p className="text-muted-foreground">Loading collections...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !collections || collections.length === 0) {
    return null; // Don't show featured section if there's an error or no collections
  }

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Featured Collections
          </h2>
          <p className="text-muted-foreground">
            Explore our handpicked collections
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * Individual Collection Card
 */
function CollectionCard({
  collection,
  index,
}: {
  collection: CollectionType;
  index: number;
}) {
  // Fetch metadata for this collection
  const { data: metadata } = useCollectionMetadata(collection.avatarCollection);

  const imageUrl = useMemo(() => {
    if (metadata?.imageUrl) {
      return metadata.imageUrl;
    }
    return collection.imageUrl || "/placeholder-collection.jpg";
  }, [metadata, collection.imageUrl]);

  const creatorAddress =
    typeof collection.creator === "string"
      ? collection.creator
      : collection.creator?.address || "Unknown";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/collections/${collection.collection}`}>
        <Card className="group overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:shadow-xl cursor-pointer">
          <CardContent className="p-0">
            {/* Cover Image */}
            <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20">
              <Image
                src={imageUrl}
                alt={collection.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Featured Badge */}
              {collection.featured && (
                <Badge className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 border-0 text-white">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>

            {/* Collection Info */}
            <div className="p-5 space-y-3">
              <div>
                <h3 className="font-bold text-lg group-hover:text-primary transition-colors line-clamp-1">
                  {collection.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {collection.totalItems || 0} items
                </p>
              </div>

              {/* Creator */}
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/shapes/svg?seed=${creatorAddress}`}
                  />
                  <AvatarFallback>{creatorAddress.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">
                  {creatorAddress.slice(0, 6)}...{creatorAddress.slice(-4)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
