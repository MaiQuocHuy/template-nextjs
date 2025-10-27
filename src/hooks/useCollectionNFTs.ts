"use client";

import { useReadContracts } from "wagmi";
import { nftCollectionContract } from "@/lib/contracts/contract";

export interface NFTData {
  tokenId: number;
  owner: `0x${string}`;
  creator: `0x${string}`;
  tokenURI: string;
  royaltyBps: bigint;
  royaltyPercentage: number;
}

/**
 * Hook to fetch multiple NFTs from a collection (tokenIds 1-8)
 * Uses wagmi's useReadContracts for efficient batch reading
 */
export function useCollectionNFTs(
  collectionAddress: `0x${string}` | undefined
) {
  const tokenIds = [1, 2, 3, 4, 5, 6, 7, 8].reverse();

  // Build contracts array for batch reading
  const contracts = tokenIds.flatMap((tokenId) => [
    {
      ...nftCollectionContract,
      address: collectionAddress,
      functionName: "ownerOf",
      args: [BigInt(tokenId)],
    },
    {
      ...nftCollectionContract,
      address: collectionAddress,
      functionName: "tokenURI",
      args: [BigInt(tokenId)],
    },
    {
      ...nftCollectionContract,
      address: collectionAddress,
      functionName: "getTokenRoyalty",
      args: [BigInt(tokenId)],
    },
  ]);

  const { data, isLoading, isError, refetch } = useReadContracts({
    contracts: contracts as any,
    query: {
      enabled: !!collectionAddress,
      staleTime: 30000, // 30 seconds
    },
  });

  // Parse results into NFTData array
  const nfts: NFTData[] = [];

  if (data) {
    for (let i = 0; i < tokenIds.length; i++) {
      const tokenId = tokenIds[i];
      const baseIndex = i * 3;

      const ownerResult = data[baseIndex];
      const tokenURIResult = data[baseIndex + 1];
      const royaltyResult = data[baseIndex + 2];

      // Skip if any result has error or is undefined
      if (
        !ownerResult ||
        ownerResult.status === "failure" ||
        !tokenURIResult ||
        tokenURIResult.status === "failure" ||
        !royaltyResult ||
        royaltyResult.status === "failure"
      ) {
        console.warn(`Token ${tokenId} data incomplete or failed`);
        continue;
      }

      const owner = ownerResult.result as `0x${string}`;
      const tokenURI = tokenURIResult.result as string;
      const royaltyData = royaltyResult.result as any;
      const creator = royaltyData?.[0] as `0x${string}`;
      const royaltyBps = royaltyData?.[1] as bigint;
      const royaltyPercentage = Number(royaltyBps) / 100;

      console.log(`🆔 Token ID: ${tokenId}`);
      console.log(`👤 Owner: ${owner}`);
      console.log(`🎨 Creator: ${creator}`);
      console.log(`🔗 Token URI: ${tokenURI}`);
      console.log(`💰 Royalty: ${royaltyPercentage}%`);

      nfts.push({
        tokenId,
        owner,
        creator,
        tokenURI,
        royaltyBps,
        royaltyPercentage,
      });
    }
  }

  return {
    nfts,
    isLoading,
    hasError: isError,
    refetch,
  };
}
