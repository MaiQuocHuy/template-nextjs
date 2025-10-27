/**
 * Marketplace Types
 * Extended NFT interfaces for marketplace functionality
 */

export interface MarketplaceNFT {
  id: string;
  name: string;
  title: string;
  image: string;
  price: string;
  currency: string;
  owner: {
    address: string;
    name?: string;
    avatar?: string;
  };
  creator: {
    name: string;
    avatar: string;
  };
  collection: {
    id: string;
    name: string;
  };
  category: string;
  featured: boolean;
  listedAt: string; // ISO date string
  likes: number;
  views: number;
}

export interface MarketplaceFilters {
  search: string;
  category: string;
  priceRange: string;
  sortBy: string;
}

export type SortOption = "newest" | "price-low" | "price-high" | "popular";
export type PriceRange = "all" | "0-1" | "1-5" | "5-10" | "10+";
