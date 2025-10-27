/**
 * Collection Detail Page - Modern & Beautiful Design
 * Displays detailed information about a specific NFT collection
 * Route: /collections/[slug]
 * Built with Next.js 15, React 19, shadcn/ui, and Tailwind CSS 4
 */

import * as React from "react";
import type { Metadata } from "next";
import { CollectionDetail } from "./components";

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `${slug} Collection | NFT Marketplace`,
    description: `Explore the ${slug} NFT collection. View items, stats, and collection details.`,
    openGraph: {
      title: `${slug} Collection`,
      description: `Discover unique NFTs in the ${slug} collection`,
      type: "website",
    },
  };
}

// Server Component - handles params and passes to Client Component
export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <CollectionDetail slug={slug} />;
}
