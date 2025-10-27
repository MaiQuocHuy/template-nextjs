/**
 * Collection Content Component
 * Displays NFT grid and collection stats
 */

"use client";

import * as React from "react";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useCollectionNFTs } from "@/hooks/useCollectionNFTs";
import { CollectionNFTCard } from "./CollectionNFTCard";
import { motion } from "framer-motion";
import { CollectionStats } from "@/hooks/useCollectionDetail";
import { useItemListings } from "@/hooks";

interface CollectionContentProps {
  collectionAddress: string;
  symbol: string;
  collectionStats?: CollectionStats;
}

export function CollectionContent({
  collectionAddress,
  symbol,
  collectionStats,
}: CollectionContentProps) {
  // Fetch NFTs from the collection (tokenIds 1-8)
  const { nfts, isLoading, hasError, refetch } = useCollectionNFTs(
    collectionAddress as `0x${string}`
  );

  const { data: listNFTs } = useItemListings({
    where: {
      nftContract: collectionAddress as `0x${string}`,
    },
  });

  console.log("NFT CollectionContent Debug:", {
    nfts,
    collectionAddress,
    listNFTs,
  });

  // Filter NFTs to only show those that are listed for sale
  const listedNFTs = React.useMemo(() => {
    if (!listNFTs || listNFTs.length === 0) return [];

    return nfts.filter((nft) => {
      // Check if this NFT's tokenId exists in the listings
      const isListed = listNFTs.some(
        (listing) => listing.tokenId == nft.tokenId
      );
      return isListed;
    });
  }, [nfts, listNFTs]);

  // Calculate mint progress using only listed NFTs
  const mintProgress = collectionStats
    ? (listedNFTs.length / Number(collectionStats.maxSupply)) * 100
    : 0;

  return (
    <div className="space-y-12">
      {/* Collection Stats Grid */}
      {collectionStats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6 grid-cols-2 md:grid-cols-4"
        >
          {/* Total Supply */}
          <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20 backdrop-blur-sm hover:border-blue-500/40 transition-all duration-300">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Total Supply
              </p>
              <p className="text-3xl font-bold">
                {collectionStats.totalSupply.toString()}
              </p>
            </div>
          </Card>

          {/* Total Minted */}
          <Card className="p-6 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 backdrop-blur-sm hover:border-emerald-500/40 transition-all duration-300">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Listed for Sale
              </p>
              <p className="text-3xl font-bold">{listedNFTs.length}</p>
            </div>
          </Card>

          {/* Max Supply */}
          <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20 backdrop-blur-sm hover:border-purple-500/40 transition-all duration-300">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Max Supply
              </p>
              <p className="text-3xl font-bold">
                {collectionStats.maxSupply.toString()}
              </p>
            </div>
          </Card>

          {/* Mint Progress */}
          <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-500/20 backdrop-blur-sm hover:border-orange-500/40 transition-all duration-300">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Progress
              </p>
              <p className="text-3xl font-bold">{mintProgress.toFixed(1)}%</p>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Section Header */}
      <div className="space-y-2">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl font-bold"
        >
          Collection Items
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-muted-foreground"
        >
          {listedNFTs.length > 0
            ? `Showing ${listedNFTs.length} items listed for sale`
            : "No items currently listed for sale"}
        </motion.p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <Card className="p-12 text-center bg-card/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Loading NFTs...</p>
          </div>
        </Card>
      )}

      {/* Error State */}
      {hasError && !isLoading && (
        <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-destructive/20">
          <div className="space-y-4">
            <div className="inline-flex p-4 rounded-full bg-destructive/10">
              <svg
                className="h-12 w-12 text-destructive"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Error Loading NFTs</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-4">
                Failed to load NFTs from this collection. Please try again.
              </p>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {!isLoading && !hasError && listedNFTs.length === 0 && (
        <Card className="p-12 text-center bg-card/50 backdrop-blur-sm">
          <div className="space-y-4">
            <div className="inline-flex p-4 rounded-full bg-primary/10">
              <svg
                className="h-12 w-12 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">No Items Listed</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                There are currently no items from this collection listed for
                sale. Check back soon!
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* NFT Grid - 4 items per row */}
      {!isLoading && !hasError && listedNFTs.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {listedNFTs.map((nft, index) => {
            // Find the matching listing for this NFT
            const listing = listNFTs?.find((l) => l.tokenId === nft.tokenId);

            return (
              <motion.div
                key={nft.tokenId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <CollectionNFTCard
                  nft={nft}
                  collectionAddress={collectionAddress}
                  listing={listing}
                />
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
