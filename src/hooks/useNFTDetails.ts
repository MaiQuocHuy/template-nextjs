/**
 * Custom Hook: useNFTDetails
 * Fetches comprehensive NFT information from the blockchain
 * Using Wagmi's useReadContracts for efficient multi-call batching
 */

"use client";

import { useReadContracts } from "wagmi";
import { getAddress } from "viem";
import { nftCollectionContract } from "@/lib/contracts/contract";
import {
  useNFTMetadata,
  type NFTMetadata,
} from "./nfts/metadata/useNFTMetadata";

export interface NFTDetails {
  tokenId: string;
  owner: string;
  creator: string;
  tokenURI: string;
  royaltyBps: number;
  royaltyPercentage: string;
  metadata: NFTMetadata | null;
  imageUrl: string;
  isLoading: boolean;
  error: Error | null;
}

interface UseNFTDetailsParams {
  collectionAddress: `0x${string}`;
  tokenId: string;
}

function normalizeContractAddress(collectionAddress: string) {
  try {
    // Ensure address starts with 0x
    const address = collectionAddress.startsWith("0x")
      ? collectionAddress
      : `0x${collectionAddress}`;

    // Validate and return checksum address
    return getAddress(address);
  } catch (error) {
    console.error("Invalid contract address:", collectionAddress);
    return null;
  }
}

export function useNFTDetails({
  collectionAddress,
  tokenId,
}: UseNFTDetailsParams): NFTDetails {
  // Convert address to proper checksum format
  const checksumAddress = normalizeContractAddress(collectionAddress);
  if (!checksumAddress) {
    return {
      tokenId,
      owner: "",
      creator: "",
      tokenURI: "",
      royaltyBps: 0,
      royaltyPercentage: "0.00",
      metadata: null,
      imageUrl: "/placeholder-nft.svg",
      isLoading: false,
      error: new Error("Invalid contract address format"),
    };
  }

  // Batch read all NFT contract data in a single call
  const { data, error, isPending, refetch } = useReadContracts({
    contracts: [
      {
        ...nftCollectionContract,
        address: checksumAddress,
        functionName: "ownerOf",
        args: [BigInt(tokenId)],
      },
      {
        ...nftCollectionContract,
        address: checksumAddress,
        functionName: "tokenURI",
        args: [BigInt(tokenId)],
      },
      {
        ...nftCollectionContract,
        address: checksumAddress,
        functionName: "getTokenRoyalty",
        args: [BigInt(tokenId)],
      },
    ],
  });

  // Extract contract data
  const [ownerResult, tokenURIResult, royaltyResult] = data || [];

  const owner = ownerResult?.result as string | undefined;
  const tokenURI = tokenURIResult?.result as string | undefined;
  const royaltyData = royaltyResult?.result as [string, bigint] | undefined;

  const creator = royaltyData?.[0];
  const royaltyBps = royaltyData?.[1] ? Number(royaltyData[1]) : 0;
  const royaltyPercentage = (royaltyBps / 100).toFixed(2);

  // Use reusable metadata hook for secure server-side fetching
  const {
    metadata,
    imageUrl,
    isLoading: isMetadataLoading,
    error: metadataError,
  } = useNFTMetadata(tokenURI);

  return {
    tokenId,
    owner: owner || "",
    creator: creator || "",
    tokenURI: tokenURI || "",
    royaltyBps,
    royaltyPercentage,
    metadata,
    imageUrl,
    isLoading: isPending || isMetadataLoading,
    error: error || metadataError,
  };
}
