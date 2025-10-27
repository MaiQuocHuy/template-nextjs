/**
 * NFTGrid Component
 * Responsive grid layout for displaying NFT cards
 */

"use client";

import { NFTCard, type NFTItem } from "./NFTCard";

interface NFTGridProps {
  nfts: NFTItem[];
}

export function NFTGrid({ nfts }: NFTGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {nfts.map((nft) => (
        <NFTCard key={nft.id} nft={nft} />
      ))}
    </div>
  );
}
