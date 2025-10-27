/**
 * Custom Hook: useApproveNFT
 * Handles NFT approval for marketplace listing
 * Separates approval logic from minting logic
 */

"use client";

import { useState, useEffect } from "react";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { toast } from "sonner";
import {
  nftCollectionContract,
  marketplaceContract,
} from "@/lib/contracts/contract";

export function useApproveNFT() {
  const [isApproving, setIsApproving] = useState(false);

  const {
    data: approvalHash,
    error: approvalError,
    isPending: isApprovalPending,
    writeContract: writeApprovalContract,
    reset: resetApprovalContract,
  } = useWriteContract();

  const { isLoading: isApprovalConfirming, isSuccess: isApprovalConfirmed } =
    useWaitForTransactionReceipt({
      hash: approvalHash,
    });

  // Handle approval errors
  useEffect(() => {
    if (approvalError && isApproving) {
      toast.error("Approval Failed", {
        description: approvalError.message,
      });
      setIsApproving(false);
    }
  }, [approvalError, isApproving]);

  const approveNFT = (collectionAddress: string) => {
    if (!collectionAddress) {
      toast.error("Collection address not found");
      return;
    }

    setIsApproving(true);
    toast.info("Approving NFT for marketplace...");

    try {
      writeApprovalContract({
        ...nftCollectionContract,
        address: collectionAddress as `0x${string}`,
        functionName: "setApprovalForAll",
        args: [marketplaceContract.address, true],
      });
    } catch (error) {
      console.error("❌ Approval error:", error);
      toast.error("Failed to approve NFT", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
      setIsApproving(false);
    }
  };

  const reset = () => {
    setIsApproving(false);
    resetApprovalContract();
  };

  return {
    approveNFT,
    reset,
    isApproving,
    isApprovalPending,
    isApprovalConfirming,
    isApprovalConfirmed,
    approvalHash,
    approvalError,
  };
}
