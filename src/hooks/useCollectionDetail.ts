"use client";

import { useReadContract } from "wagmi";
import { nftCollectionContract } from "@/lib/contracts/contract";
import { useQuery } from "@tanstack/react-query";
import { subgraphClient } from "@/lib/subgraph/subgraph-client";
import { GET_COLLECTIONS } from "@/lib/graphql/collections/listings";
import { CollectionCreated } from "@/lib/graphql/generated";

export interface CollectionStats {
  totalSupply: bigint;
  totalMinted: bigint;
  maxSupply: bigint;
  creator: `0x${string}`;
  avatarCollection: string;
  description: string;
  externalUrl: string;
}

export function useCollectionDetail(symbol: string) {
  // Step 1: fetch from subgraph
  const {
    data: collectionData,
    isLoading: isLoadingSubgraph,
    error: subgraphError,
  } = useQuery({
    queryKey: ["collection", symbol],
    queryFn: async (): Promise<CollectionCreated | null> => {
      const res = await subgraphClient.request<{
        collectionCreateds: CollectionCreated[];
      }>(GET_COLLECTIONS, { where: { symbol } });
      return res.collectionCreateds[0] || null;
    },
    enabled: !!symbol,
  });

  // Step 2: fetch from contract using wagmi
  const collectionAddress = collectionData?.collection as
    | `0x${string}`
    | undefined;

  const {
    data: collectionStats,
    isLoading: isLoadingContract,
    error: contractError,
    refetch,
  } = useReadContract({
    ...nftCollectionContract,
    address: collectionAddress,
    functionName: "getCollectionStats",
    query: {
      enabled: !!collectionAddress,
    },
  });

  // Debug logging
  console.log("🔍 useCollectionDetail Debug:", {
    symbol,
    collectionAddress,
    hasAddress: !!collectionAddress,
    isLoadingContract,
    contractError,
    rawCollectionStats: collectionStats,
  });

  // Transform the result to match expected format
  const stats: CollectionStats | undefined = collectionStats
    ? {
        totalSupply: (collectionStats as any)[0],
        totalMinted: (collectionStats as any)[1],
        maxSupply: (collectionStats as any)[2],
        creator: (collectionStats as any)[3],
        avatarCollection: (collectionStats as any)[4],
        description: (collectionStats as any)[5],
        externalUrl: (collectionStats as any)[6],
      }
    : undefined;

  return {
    collectionData,
    collectionStats: stats,
    collectionAddress,
    isLoading: isLoadingSubgraph || isLoadingContract,
    error: subgraphError || contractError,
    refetch,
  };
}
