/**
 * Custom Hook: useNFTFull
 * Generates enriched NFT dataset for marketplace rendering
 * Combines listing data, NFT details, and collection metadata
 * Built for Next.js 15 and React 19
 */

"use client";

import { useMemo } from "react";
import { useItemListings } from "@/hooks";
import useCategories from "./collections/metadata/useCategories";
import { useNFTDetails } from "./useNFTDetails";
import type { ItemListed } from "@/lib/graphql/generated";

export interface EnrichedNFT {
  // Listing information
  listingId: string;
  nftContract: string;
  tokenId: string;
  seller: string;
  price: bigint;
  paymentToken: string;
  blockTimestamp: string;

  // NFT details
  owner: string;
  creator: string;
  tokenURI: string;
  royaltyPercentage: string;
  metadata: {
    name?: string;
    description?: string;
    image?: string;
    attributes?: Array<{ trait_type: string; value: string | number }>;
  } | null;
  imageUrl: string;

  // Collection metadata
  categories: string[];

  // Loading states
  isLoadingDetails: boolean;
  isLoadingCategories: boolean;
}

interface UseNFTFullOptions {
  first?: number;
  skip?: number;
}

function useNFTFull(options?: UseNFTFullOptions) {
  const { first = 20, skip = 0 } = options || {};

  // Fetch all item listings from the subgraph
  const {
    data: listItems,
    isLoading: isLoadingListings,
    error: listingsError,
  } = useItemListings({
    first,
    skip,
    orderBy: "blockTimestamp" as any,
    orderDirection: "desc",
  });

  return {
    listings: listItems || [],
    isLoading: isLoadingListings,
    error: listingsError,
    totalCount: listItems?.length || 0,
  };
}

/**
 * Hook to enrich a single NFT listing with details and metadata
 * Use this in your component for each listing
 */
function useEnrichedNFT(listing: ItemListed) {
  // Fetch NFT details from blockchain
  const nftDetails = useNFTDetails({
    collectionAddress: listing.nftContract as `0x${string}`,
    tokenId: listing.tokenId,
  });

  // Fetch collection categories
  const { categories, isLoading: isLoadingCategories } = useCategories(
    listing.nftContract
  );

  // Combine all data
  const enrichedData: EnrichedNFT = useMemo(
    () => ({
      // Listing information
      listingId: listing.listingId,
      nftContract: listing.nftContract,
      tokenId: listing.tokenId,
      seller: listing.seller,
      price: BigInt(listing.price),
      paymentToken: listing.paymentToken,
      blockTimestamp: listing.blockTimestamp,

      // NFT details
      owner: nftDetails.owner,
      creator: nftDetails.creator,
      tokenURI: nftDetails.tokenURI,
      royaltyPercentage: nftDetails.royaltyPercentage,
      metadata: nftDetails.metadata,
      imageUrl: nftDetails.imageUrl,

      // Collection metadata
      categories,

      // Loading states
      isLoadingDetails: nftDetails.isLoading,
      isLoadingCategories,
    }),
    [listing, nftDetails, categories, isLoadingCategories]
  );

  return enrichedData;
}

export { useNFTFull, useEnrichedNFT };
