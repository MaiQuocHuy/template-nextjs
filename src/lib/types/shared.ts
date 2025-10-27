/**
 * Shared Types for NFT Marketplace
 * Standard interfaces used across the application
 */

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  itemsCount: number;
  floorPrice: string;
  creator: string;
}

export interface NFTItem {
  id: string;
  title: string;
  image: string;
  price: string;
  creator: {
    name: string;
    avatar: string;
  };
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count?: number;
}
