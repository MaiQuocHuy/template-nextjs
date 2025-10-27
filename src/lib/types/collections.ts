// src/lib/types/collections.ts

export interface Collection {
  id: string;
  name: string;
  symbol: string;
  description: string;
  avatarCollection: string;
  collection: string; // Contract address
  creator: string | { address: string; name?: string; avatarUrl?: string }; // Wallet address or creator object
  maxSupply: string;
  blockNumber: string;
  blockTimestamp: string;
  transactionHash: string;
  // Extended properties (from Pinata metadata)
  categories?: string[];
  imageUrl?: string;
  bannerUrl?: string; // Banner image URL
  totalItems?: number;
  totalVolume?: number;
  verified?: boolean;
  featured?: boolean;
  trending?: boolean;
}

export type CollectionCategory =
  | "Art"
  | "Photography"
  | "Gaming"
  | "Music"
  | "Sports"
  | "Utility"
  | "All";
export type CollectionSortOption =
  | "volume-high"
  | "volume-low"
  | "newest"
  | "popular";

export interface CollectionFilters {
  category: CollectionCategory;
  trending: boolean;
  verified: boolean;
  sortBy: CollectionSortOption;
}
