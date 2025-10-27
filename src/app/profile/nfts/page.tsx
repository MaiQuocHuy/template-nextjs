/**
 * My NFTs Page
 * Displays NFTs owned by the connected wallet
 * Features: Wallet connection check, loading states, empty states
 */

"use client";

import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import dynamic from "next/dynamic";
import { ImageOff, Wallet as WalletIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { NFTGrid } from "./components/NFTGrid";
import { NFTSkeletonGrid } from "./components/NFTSkeleton";
import type { NFTItem } from "./components/NFTCard";

// Dynamic import to prevent hydration issues
const WalletWarning = dynamic(
  () =>
    import("@/components/atoms/WalletWarning").then((mod) => mod.WalletWarning),
  { ssr: false }
);

export default function MyNFTsPage() {
  const { address, isConnected } = useAccount();
  const [nfts, setNfts] = useState<NFTItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingWallet, setIsCheckingWallet] = useState(true);

  // Check wallet connection status
  useEffect(() => {
    // Small delay to prevent flash
    const timer = setTimeout(() => {
      setIsCheckingWallet(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Fetch NFTs when wallet is connected
  useEffect(() => {
    if (!isConnected || !address) {
      setIsLoading(false);
      return;
    }

    const fetchNFTs = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/profile/nfts?address=${address}`);
        const data = await response.json();

        if (data.success) {
          setNfts(data.data);
        } else {
          toast.error("Failed to fetch NFTs");
        }
      } catch (error) {
        console.error("Error fetching NFTs:", error);
        toast.error("Failed to load your NFTs");
      } finally {
        setIsLoading(false);
      }
    };

    fetchNFTs();
  }, [isConnected, address]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-3 shadow-lg">
              <WalletIcon className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">My NFTs</h1>
              <p className="text-muted-foreground">
                View and manage your digital collectibles
              </p>
            </div>
          </div>
        </div>

        {/* Wallet Checking State */}
        {isCheckingWallet ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur-xl opacity-50 animate-pulse" />
              <div className="relative rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 shadow-2xl">
                <Loader2 className="h-12 w-12 animate-spin text-white" />
              </div>
            </div>
            <p className="mt-6 text-lg font-medium">
              Checking wallet connection...
            </p>
            <p className="text-sm text-muted-foreground">Please wait</p>
          </div>
        ) : !isConnected ? (
          /* Wallet Not Connected */
          <div className="space-y-6">
            <WalletWarning />
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-full bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6 dark:from-indigo-950 dark:via-purple-950 dark:to-pink-950">
                <WalletIcon className="h-12 w-12 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">
                No Wallet Connected
              </h3>
              <p className="text-muted-foreground max-w-md">
                Connect your wallet to view your NFT collection
              </p>
            </div>
          </div>
        ) : isLoading ? (
          /* Loading NFTs */
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading your NFTs...</span>
            </div>
            <NFTSkeletonGrid count={8} />
          </div>
        ) : nfts.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 p-6 dark:from-gray-800 dark:to-gray-900">
              <ImageOff className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">No NFTs Found</h3>
            <p className="text-muted-foreground max-w-md mb-6">
              You don&apos;t have any NFTs in your collection yet. Start
              exploring the marketplace to find amazing digital art!
            </p>
            <a
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Explore Marketplace
            </a>
          </div>
        ) : (
          /* NFT Grid */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {nfts.length}
                </span>{" "}
                NFT
                {nfts.length !== 1 ? "s" : ""}
              </p>
              {/* Future: Add filter/sort dropdown here */}
            </div>
            <NFTGrid nfts={nfts} />
          </div>
        )}
      </div>
    </div>
  );
}
