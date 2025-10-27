/**
 * Custom Hook: useMintNFT
 * Handles NFT minting logic with proper state management
 * Follows Wagmi best practices for transaction handling
 */

"use client";

import { useState, useEffect } from "react";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { toast } from "sonner";
import { decodeEventLog } from "viem";
import { nftCollectionContract } from "@/lib/contracts/contract";

interface MintNFTParams {
  name: string;
  description: string;
  file: File;
  collectionId: string;
  royalty: number;
}

export function useMintNFT() {
  const { address } = useAccount();
  const [isUploading, setIsUploading] = useState(false);
  const [mintedTokenId, setMintedTokenId] = useState<bigint | null>(null);

  // Mint transaction hooks
  const {
    data: hash,
    error: writeError,
    isPending: isWritePending,
    writeContract,
    reset: resetWriteContract,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    data: receipt,
  } = useWaitForTransactionReceipt({
    hash,
  });

  // Extract minted token ID from transaction receipt
  useEffect(() => {
    if (isConfirmed && receipt && !mintedTokenId) {
      try {
        const tokenMintedLog = receipt.logs.find((log) => {
          try {
            const decoded = decodeEventLog({
              abi: nftCollectionContract.abi,
              data: log.data,
              topics: log.topics,
            });
            return decoded.eventName === "TokenMinted";
          } catch {
            return false;
          }
        });

        if (tokenMintedLog) {
          const decoded = decodeEventLog({
            abi: nftCollectionContract.abi,
            data: tokenMintedLog.data,
            topics: tokenMintedLog.topics,
          });

          const tokenId = (decoded.args as any).tokenId as bigint;
          setMintedTokenId(tokenId);
          console.log("✅ NFT Minted - Token ID:", tokenId.toString());
        }
      } catch (error) {
        console.error("Error extracting token ID:", error);
      }
    }
  }, [isConfirmed, receipt, mintedTokenId]);

  // Handle transaction errors
  useEffect(() => {
    if (writeError) {
      toast.error("Minting Failed", {
        description: writeError.message,
      });
      setIsUploading(false);
    }
  }, [writeError]);

  const mintNFT = async (params: MintNFTParams) => {
    if (!address) {
      toast.error("Wallet not connected");
      return null;
    }

    setIsUploading(true);
    setMintedTokenId(null);

    try {
      toast.info("Uploading image to IPFS...");

      // Upload image via API route
      const imageFormData = new FormData();
      imageFormData.append("file", params.file);

      const imageResponse = await fetch("/api/ipfs/upload", {
        method: "POST",
        body: imageFormData,
      });

      if (!imageResponse.ok) {
        throw new Error("Failed to upload image to IPFS");
      }

      const imageData = await imageResponse.json();
      console.log("📦 IPFS Image Upload:", imageData.cid);

      toast.info("Uploading metadata to IPFS...");

      // Upload metadata via API route
      const metadataFormData = new FormData();
      metadataFormData.append(
        "metadata",
        JSON.stringify({
          name: params.name,
          description: params.description,
          image: `${process.env.NEXT_PUBLIC_URL_IMAGE!}/${imageData.cid}`,
        })
      );

      const metadataResponse = await fetch("/api/ipfs/upload", {
        method: "POST",
        body: metadataFormData,
      });

      if (!metadataResponse.ok) {
        throw new Error("Failed to upload metadata to IPFS");
      }

      const metadataData = await metadataResponse.json();
      console.log("📦 IPFS Metadata Upload:", metadataData.cid);

      toast.info("Initiating blockchain transaction...");

      // Call mintNFT contract function
      writeContract({
        ...nftCollectionContract,
        address: params.collectionId as `0x${string}`,
        functionName: "mintNFT",
        args: [address, metadataData.cid, BigInt(params.royalty)],
      });

      return metadataData.cid;
    } catch (error) {
      console.error("❌ Minting error:", error);
      toast.error("Failed to prepare NFT mint", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
      setIsUploading(false);
      return null;
    }
  };

  const reset = () => {
    setIsUploading(false);
    setMintedTokenId(null);
    resetWriteContract();
  };

  return {
    mintNFT,
    reset,
    isUploading,
    isWritePending,
    isConfirming,
    isConfirmed,
    mintedTokenId,
    hash,
  };
}
