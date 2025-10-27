/**
 * NFT Marketplace Page
 * Browse and filter NFTs for sale
 */

import { Suspense } from "react";
import type { Metadata } from "next";
import { Skeleton } from "@/components/ui/skeleton";
import { MarketplaceClient } from "./components";

export const metadata: Metadata = {
  title: "NFT Marketplace - Discover & Collect Unique Digital Assets",
  description:
    "Browse our curated NFT marketplace. Discover unique digital art, collectibles, gaming items, and more from top creators.",
  openGraph: {
    title: "NFT Marketplace - Discover & Collect Unique Digital Assets",
    description:
      "Browse our curated NFT marketplace. Discover unique digital art, collectibles, gaming items, and more from top creators.",
    type: "website",
  },
};

export default function MarketplacePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-12 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Discover, Collect, and Trade{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Extraordinary NFTs
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore the world&apos;s premier NFT marketplace. From digital art
              to gaming assets, find your next favorite NFT.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 md:px-12 py-8 max-w-7xl mx-auto">
        <Suspense fallback={<MarketplaceLoadingSkeleton />}>
          <MarketplaceClient />
        </Suspense>
      </section>
    </main>
  );
}

/**
 * Loading skeleton for marketplace
 */
function MarketplaceLoadingSkeleton() {
  return (
    <div className="space-y-12">
      {/* Featured Section Skeleton */}
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar Skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-3 gap-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
