/**
 * NFT Details Page
 * Route: /nft/[id]
 * Displays detailed information about a specific NFT with buy functionality
 */

import { use, Suspense } from "react";
import { Metadata } from "next";
import NFTDetailsSkeleton from "./molecules/NFTDetailsSkeleton";
import NFTDetailsContent from "./molecules/NFTDetailsContent";

interface NFTPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate metadata for the NFT page
 */
export async function generateMetadata({
  params,
}: NFTPageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `NFT Marketplace`,
    description: `Explore detailed information about the NFT with ID: ${slug}`,
  };
}

/**
 * Main NFT Details Page
 */
export default function NFTPage({ params }: NFTPageProps) {
  const { slug } = use(params);
  const decodeSlug = decodeURIComponent(slug);
  const [tokenId, collectionAddress] = decodeSlug.split(":");

  // Ensure address has 0x prefix and proper checksum
  const formattedAddress = collectionAddress.startsWith("0x")
    ? collectionAddress
    : `0x${collectionAddress}`;

  return (
    <Suspense fallback={<NFTDetailsSkeleton />}>
      <NFTDetailsContent
        tokenId={tokenId}
        collectionAddress={formattedAddress}
      />
    </Suspense>
  );
}
