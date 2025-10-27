/**
 * Custom Hook: useMintFlow
 * Orchestrates the complete NFT minting flow: Mint → Approve → List
 * Provides a unified interface for the entire process
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { useApproveNFT } from "./useApproveNFT";
import { useMintNFT } from "./useMintNFT";
import { useListNFT } from "./useListNFT";

interface MintFlowParams {
  name: string;
  description: string;
  file: File;
  collectionId: string;
  royalty: number;
  listForSale: boolean;
  price?: string;
}

type FlowStep = "idle" | "minting" | "approving" | "listing" | "completed";

export function useMintFlow() {
  const [currentStep, setCurrentStep] = useState<FlowStep>("idle");
  const [shouldList, setShouldList] = useState(false);
  const [listingPrice, setListingPrice] = useState<string>("");
  const [collectionAddress, setCollectionAddress] = useState<string>("");

  const mintNFT = useMintNFT();
  const approveNFT = useApproveNFT();
  const listNFT = useListNFT();

  // Step 1: Mint NFT - then either approve+list or just complete
  useEffect(() => {
    if (
      mintNFT.isConfirmed &&
      mintNFT.mintedTokenId &&
      currentStep === "minting" &&
      collectionAddress != ""
    ) {
      if (shouldList) {
        // User wants to list for sale - approve first, then list
        setCurrentStep("approving");
        toast.info("Approving NFT for marketplace...");
        approveNFT.approveNFT(collectionAddress);
      } else {
        // User doesn't want to list - just complete
        setCurrentStep("completed");
        toast.success("NFT Minted Successfully! 🎉", {
          description: "Your NFT has been minted to your wallet",
        });
      }
    }
  }, [
    mintNFT.isConfirmed,
    mintNFT.mintedTokenId,
    currentStep,
    shouldList,
    collectionAddress,
  ]);

  // Step 2: After approval completes, call listNFT
  useEffect(() => {
    if (
      (approveNFT.isApprovalConfirmed || approveNFT.approvalError) &&
      currentStep === "approving" &&
      mintNFT.mintedTokenId
    ) {
      setCurrentStep("listing");
      toast.info("Listing NFT on marketplace...");

      listNFT.listNFT({
        collectionAddress,
        tokenId: mintNFT.mintedTokenId,
        price: listingPrice,
      });
    }
  }, [
    approveNFT.isApprovalConfirmed,
    approveNFT.approvalError,
    currentStep,
    mintNFT.mintedTokenId,
    collectionAddress,
    listingPrice,
  ]);

  // Step 3: List NFT on marketplace
  useEffect(() => {
    if (listNFT.isListingConfirmed && currentStep === "listing") {
      setCurrentStep("completed");
      toast.success("NFT Listed Successfully! 🎉", {
        description: "Your NFT has been minted and listed on the marketplace",
      });
    } else if (listNFT.listingError && currentStep === "listing") {
      // Listing failed, check if it's due to lack of approval
      const errorMessage = listNFT.listingError.message || "";
      if (
        errorMessage.includes("not approved") ||
        errorMessage.includes("ERC721: caller is not token owner or approved")
      ) {
        toast.error("Listing Failed - Approval Required", {
          description: "Please approve the NFT for marketplace before listing",
        });
      } else {
        toast.error("Listing Failed", {
          description: errorMessage,
        });
      }
      setCurrentStep("completed");
    }
  }, [listNFT.isListingConfirmed, listNFT.listingError, currentStep]);

  const startMintFlow = useCallback(async (params: MintFlowParams) => {
    setCurrentStep("minting");
    setShouldList(params.listForSale);
    setListingPrice(params.price || "");
    setCollectionAddress(params.collectionId);

    await mintNFT.mintNFT({
      name: params.name,
      description: params.description,
      file: params.file,
      collectionId: params.collectionId,
      royalty: params.royalty,
    });
  }, []);

  const resetFlow = useCallback(() => {
    setCurrentStep("idle");
    setShouldList(false);
    setListingPrice("");
    setCollectionAddress("");
    mintNFT.reset();
    approveNFT.reset();
    listNFT.reset();
  }, []);

  const isProcessing =
    mintNFT.isUploading ||
    mintNFT.isWritePending ||
    mintNFT.isConfirming ||
    approveNFT.isApproving ||
    approveNFT.isApprovalPending ||
    approveNFT.isApprovalConfirming ||
    listNFT.isListing ||
    listNFT.isListingPending ||
    listNFT.isListingConfirming;

  const isCompleted = currentStep === "completed";

  return {
    startMintFlow,
    resetFlow,
    currentStep,
    isProcessing,
    isCompleted,
    mintedTokenId: mintNFT.mintedTokenId,
    // Expose individual hook states for granular control
    mint: {
      isUploading: mintNFT.isUploading,
      isWritePending: mintNFT.isWritePending,
      isConfirming: mintNFT.isConfirming,
    },
    approve: {
      isApproving: approveNFT.isApproving,
      isPending: approveNFT.isApprovalPending,
      isConfirming: approveNFT.isApprovalConfirming,
    },
    list: {
      isListing: listNFT.isListing,
      isPending: listNFT.isListingPending,
      isConfirming: listNFT.isListingConfirming,
    },
  };
}
