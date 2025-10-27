/**
 * Search Types
 * Type definitions for NFT search functionality
 */

import type { MarketplaceNFT } from "./marketplace";

/**
 * Search type enum
 */
export type SearchType = "nft" | "collection" | "user";

/**
 * Collection search result
 */
export interface CollectionResult {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  bannerImage?: string;
  owner: {
    address: string;
    name?: string;
    avatar?: string;
  };
  itemCount: number;
  floorPrice: string;
  totalVolume: string;
  verified: boolean;
  category: string;
}

/**
 * User search result
 */
export interface UserResult {
  address: string;
  username?: string;
  displayName?: string;
  avatar?: string;
  bio?: string;
  verified: boolean;
  nftCount: number;
  collectionCount: number;
  followersCount: number;
  joinedAt: string;
}

/**
 * Search filters
 */
export interface SearchFilters {
  query: string;
  type: SearchType;
  category?: string;
  priceRange?: string;
  sortBy?: string;
}

/**
 * Search result union type
 */
export type SearchResult = MarketplaceNFT | CollectionResult | UserResult;

/**
 * Search response
 */
export interface SearchResponse<T = SearchResult> {
  results: T[];
  total: number;
  query: string;
  type: SearchType;
}

/**
 * Recent search item
 */
export interface RecentSearch {
  id: string;
  query: string;
  type: SearchType;
  timestamp: number;
}
