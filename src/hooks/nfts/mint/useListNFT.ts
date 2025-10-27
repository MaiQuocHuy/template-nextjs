/**
 * Custom Hook: useListNFT
 * Handles NFT listing on marketplace
 * Separates listing logic for better maintainability
 */

"use client";

import { useState, useEffect } from "react";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { toast } from "sonner";
import { marketplaceContract } from "@/lib/contracts/contract";

interface ListNFTParams {
  collectionAddress: string;
  tokenId: bigint;
  price: string;
}

export function useListNFT() {
  const [isListing, setIsListing] = useState(false);

  const {
    data: listingHash,
    error: listingError,
    isPending: isListingPending,
    writeContract: writeListingContract,
    reset: resetListingContract,
  } = useWriteContract();

  const { isLoading: isListingConfirming, isSuccess: isListingConfirmed } =
    useWaitForTransactionReceipt({
      hash: listingHash,
    });

  // Handle listing errors
  useEffect(() => {
    if (listingError && isListing) {
      toast.error("Listing Failed", {
        description: listingError.message,
      });
      setIsListing(false);
    }
  }, [listingError, isListing]);

  const listNFT = (params: ListNFTParams) => {
    if (!params.tokenId || !params.price) {
      toast.error("Missing listing information");
      return;
    }

    setIsListing(true);
    toast.info("Listing NFT on marketplace...");

    try {
      // Convert price from ETH to Wei
      const priceInWei = BigInt(Math.floor(parseFloat(params.price) * 1e18));
      const paymentToken = "0x0000000000000000000000000000000000000000"; // ETH

      writeListingContract({
        ...marketplaceContract,
        functionName: "listItem",
        args: [
          params.collectionAddress as `0x${string}`,
          params.tokenId,
          priceInWei,
          paymentToken as `0x${string}`,
        ],
      });
    } catch (error) {
      console.error("❌ Listing error:", error);
      toast.error("Failed to list NFT", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
      setIsListing(false);
    }
  };

  const reset = () => {
    setIsListing(false);
    resetListingContract();
  };

  return {
    listNFT,
    reset,
    isListing,
    isListingPending,
    isListingConfirming,
    isListingConfirmed,
    listingHash,
    listingError,
  };
}
