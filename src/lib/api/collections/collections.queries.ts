"use client";

import { GET_COLLECTIONS } from "@/lib/graphql/collections/listings";
import {
  CollectionCreated,
  CollectionCreated_OrderBy,
} from "@/lib/graphql/generated";
import { subgraphClient } from "@/lib/subgraph/subgraph-client";
import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { useReadContract } from "wagmi";

export const collectionsKeys = {
  all: ["collections"] as const,
  list: (params?: Record<string, any>) =>
    params
      ? [...collectionsKeys.all, "list", JSON.stringify(params)]
      : [...collectionsKeys.all, "list"],
};

type GetAllCollectionsResponse = {
  collectionCreateds: CollectionCreated[];
};

type CollectionsQueryParams = {
  where?: Record<string, any>;
  first?: number;
  skip?: number;
  orderBy?: CollectionCreated_OrderBy;
  orderDirection?: "asc" | "desc";
};

export function useCollections(
  params?: CollectionsQueryParams,
  options?: Omit<
    UseQueryOptions<CollectionCreated[], Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: collectionsKeys.list(params),
    queryFn: async (): Promise<CollectionCreated[]> => {
      const {
        where,
        first = 20,
        skip = 0,
        orderBy,
        orderDirection,
      } = params || {};

      const data = await subgraphClient.request<GetAllCollectionsResponse>(
        GET_COLLECTIONS,
        {
          where,
          first,
          skip,
          orderBy,
          orderDirection,
        }
      );

      return data.collectionCreateds || [];
    },
    ...options,
  });
}
