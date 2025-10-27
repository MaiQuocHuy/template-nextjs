/**
 * Collection Detail Client Component
 * Handles client-side data fetching and rendering
 */

"use client";

import * as React from "react";
import { useCollectionDetail } from "@/hooks/useCollectionDetail";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { CollectionError } from "./CollectionError";
import { CollectionHero } from "./CollectionHero";
import { CollectionContent } from "./CollectionContent";

interface CollectionDetailProps {
  slug: string;
}

export function CollectionDetail({ slug }: CollectionDetailProps) {
  const {
    collectionData,
    collectionStats,
    collectionAddress,
    isLoading,
    error,
  } = useCollectionDetail(slug);

  console.log("CollectionDetail Debug:", collectionData);

  const { data: metadata, isLoading: isLoadingMetadata } =
    useCollectionMetadata(collectionData?.avatarCollection || "");

  // Loading state
  if (isLoading || isLoadingMetadata) {
    return <CollectionSkeleton />;
  }

  // Error state
  if (error || !collectionData) {
    return (
      <CollectionError
        message={
          error?.message || "Failed to load collection. Please try again."
        }
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Banner & Key Info */}
      <CollectionHero
        name={collectionData.name || "Unnamed Collection"}
        symbol={collectionData.symbol || ""}
        description={collectionStats?.description || ""}
        bannerUrl={metadata?.bannerUrl || "/placeholder-banner.jpg"}
        avatarUrl={metadata?.imageUrl || "/placeholder-avatar.jpg"}
        creator={collectionStats?.creator || "0x0"}
        collectionAddress={collectionAddress || "0x0"}
        categories={metadata?.categories || []}
      />

      {/* Main Content Section */}
      <section className="bg-gradient-to-b from-background via-muted/20 to-background py-12">
        <div className="container mx-auto px-4">
          <CollectionContent
            collectionAddress={collectionAddress || "0x0"}
            symbol={slug}
            collectionStats={collectionStats}
          />
        </div>
      </section>
    </div>
  );
}
