"use client";

import { GET_ITEM_LISTINGS } from "@/lib/graphql/nfts/listings";
import {
  ItemListed,
  ItemListed_OrderBy,
  ItemListed_Filter,
} from "@/lib/graphql/generated";
import { subgraphClient } from "@/lib/subgraph/subgraph-client";
import { useQuery, type UseQueryOptions } from "@tanstack/react-query";

export const itemListingsKeys = {
  all: ["itemListings"] as const,
  list: (params?: Record<string, any>) =>
    params
      ? [...itemListingsKeys.all, "list", JSON.stringify(params)]
      : [...itemListingsKeys.all, "list"],
  detail: (id: string) => [...itemListingsKeys.all, "detail", id] as const,
};

type GetItemListingsResponse = {
  itemListeds: ItemListed[];
};

type ItemListingsQueryParams = {
  where?: ItemListed_Filter;
  first?: number;
  skip?: number;
  orderBy?: ItemListed_OrderBy;
  orderDirection?: "asc" | "desc";
};

/**
 * Custom hook to fetch NFT item listings from the subgraph
 * @param params - Query parameters for filtering, pagination, and sorting
 * @param options - Additional react-query options
 * @returns Query result with item listings data
 *
 * @example
 * // Fetch all listings
 * const { data, isLoading } = useItemListings();
 *
 * @example
 * // Fetch listings for a specific NFT contract
 * const { data } = useItemListings({
 *   where: { nftContract: "0x123..." }
 * });
 *
 * @example
 * // Fetch listings for a specific NFT with token ID
 * const { data } = useItemListings({
 *   where: {
 *     nftContract: "0x123...",
 *     tokenId: "1"
 *   },
 *   orderBy: ItemListed_OrderBy.BlockTimestamp,
 *   orderDirection: "desc"
 * });
 */
export function useItemListings(
  params?: ItemListingsQueryParams,
  options?: Omit<UseQueryOptions<ItemListed[], Error>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: itemListingsKeys.list(params),
    queryFn: async (): Promise<ItemListed[]> => {
      const {
        where,
        first = 20,
        skip = 0,
        orderBy = ItemListed_OrderBy.BlockTimestamp,
        orderDirection = "desc",
      } = params || {};

      const data = await subgraphClient.request<GetItemListingsResponse>(
        GET_ITEM_LISTINGS,
        {
          where,
          first,
          skip,
          orderBy,
          orderDirection,
        }
      );

      return data.itemListeds || [];
    },
    ...options,
  });
}

/**
 * Custom hook to fetch a single NFT listing by specific criteria
 * @param nftContract - The NFT contract address
 * @param tokenId - The token ID
 * @param options - Additional react-query options
 * @returns Query result with the specific item listing
 *
 * @example
 * const { data: listing, isLoading } = useItemListing(
 *   "0x123...",
 *   "1"
 * );
 */
export function useItemListing(
  nftContract?: string,
  tokenId?: string,
  options?: Omit<
    UseQueryOptions<ItemListed | null, Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: itemListingsKeys.detail(`${nftContract}-${tokenId}`),
    queryFn: async (): Promise<ItemListed | null> => {
      if (!nftContract || !tokenId) return null;

      const data = await subgraphClient.request<GetItemListingsResponse>(
        GET_ITEM_LISTINGS,
        {
          where: {
            nftContract,
            tokenId,
          },
          first: 1,
          orderBy: ItemListed_OrderBy.BlockTimestamp,
          orderDirection: "desc",
        }
      );

      return data.itemListeds[0] || null;
    },
    enabled: !!nftContract && !!tokenId,
    ...options,
  });
}
