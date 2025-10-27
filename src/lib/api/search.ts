/**
 * Search API
 * Mock API for NFT, collection, and user search
 */

import type {
  SearchType,
  CollectionResult,
  UserResult,
  SearchResponse,
} from "@/lib/types/search";
import type {
  MarketplaceNFT,
  SortOption,
  PriceRange,
} from "@/lib/types/marketplace";
import { getMarketplaceNFTs } from "./marketplace";

/**
 * Mock collections database
 */
const MOCK_COLLECTIONS: CollectionResult[] = [
  {
    id: "cosmic-voyagers",
    name: "Cosmic Voyagers",
    description:
      "Journey through the cosmos with this exclusive collection of space-themed NFTs",
    coverImage: "https://picsum.photos/seed/cosmic-collection/400/400",
    bannerImage: "https://picsum.photos/seed/cosmic-banner/1200/400",
    owner: {
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb7",
      name: "CosmicCreator",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cosmic",
    },
    itemCount: 10000,
    floorPrice: "2.5",
    totalVolume: "15420",
    verified: true,
    category: "Art",
  },
  {
    id: "mythical-beasts",
    name: "Mythical Beasts",
    description:
      "Legendary creatures from ancient mythology brought to life as NFTs",
    coverImage: "https://picsum.photos/seed/mythical-collection/400/400",
    owner: {
      address: "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199",
      name: "DragonMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dragon",
    },
    itemCount: 8888,
    floorPrice: "5.0",
    totalVolume: "28500",
    verified: true,
    category: "Gaming",
  },
  {
    id: "cyber-warriors",
    name: "Cyber Warriors",
    description: "Futuristic samurai warriors in the neon-lit cyberpunk world",
    coverImage: "https://picsum.photos/seed/cyber-collection/400/400",
    bannerImage: "https://picsum.photos/seed/cyber-banner/1200/400",
    owner: {
      address: "0x9876543210987654321098765432109876543210",
      name: "SamuraiLord",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=samurai",
    },
    itemCount: 5555,
    floorPrice: "3.8",
    totalVolume: "18200",
    verified: false,
    category: "Art",
  },
  {
    id: "neon-apes",
    name: "Neon Apes",
    description: "Vibrant ape avatars with neon aesthetics and unique traits",
    coverImage: "https://picsum.photos/seed/ape-collection/400/400",
    owner: {
      address: "0xAbCdEf1234567890AbCdEf1234567890AbCdEf12",
      name: "ApeArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ape",
    },
    itemCount: 3333,
    floorPrice: "1.2",
    totalVolume: "8900",
    verified: true,
    category: "PFP",
  },
  {
    id: "pixel-punks",
    name: "Pixel Punks",
    description: "Retro pixel art punks inspired by the early days of crypto",
    coverImage: "https://picsum.photos/seed/pixel-collection/400/400",
    owner: {
      address: "0x1234567890123456789012345678901234567890",
      name: "PixelMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pixel",
    },
    itemCount: 10000,
    floorPrice: "0.5",
    totalVolume: "5200",
    verified: false,
    category: "PFP",
  },
  {
    id: "abstract-dreams",
    name: "Abstract Dreams",
    description:
      "AI-generated abstract art that pushes the boundaries of digital creativity",
    coverImage: "https://picsum.photos/seed/abstract-collection/400/400",
    bannerImage: "https://picsum.photos/seed/abstract-banner/1200/400",
    owner: {
      address: "0xFedCbA0987654321FedCbA0987654321FedCbA09",
      name: "ModernArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=modern",
    },
    itemCount: 1000,
    floorPrice: "7.5",
    totalVolume: "12400",
    verified: true,
    category: "Art",
  },
  {
    id: "space-explorers",
    name: "Space Explorers",
    description:
      "Explore the universe with these intergalactic adventurer NFTs",
    coverImage: "https://picsum.photos/seed/space-collection/400/400",
    owner: {
      address: "0x5678901234567890123456789012345678901234",
      name: "SpaceTrader",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=space",
    },
    itemCount: 7777,
    floorPrice: "2.2",
    totalVolume: "16800",
    verified: false,
    category: "Gaming",
  },
  {
    id: "virtual-lands",
    name: "Virtual Lands",
    description:
      "Own prime metaverse real estate in this exclusive virtual world",
    coverImage: "https://picsum.photos/seed/land-collection/400/400",
    bannerImage: "https://picsum.photos/seed/land-banner/1200/400",
    owner: {
      address: "0x9012345678901234567890123456789012345678",
      name: "MetaBuilder",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=meta",
    },
    itemCount: 5000,
    floorPrice: "12.0",
    totalVolume: "45000",
    verified: true,
    category: "Metaverse",
  },
];

/**
 * Mock users database
 */
const MOCK_USERS: UserResult[] = [
  {
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb7",
    username: "cryptoartist",
    displayName: "Crypto Artist Pro",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist",
    bio: "Digital artist creating unique NFT collections. Passionate about blockchain and web3.",
    verified: true,
    nftCount: 156,
    collectionCount: 3,
    followersCount: 12500,
    joinedAt: new Date("2021-03-15").toISOString(),
  },
  {
    address: "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199",
    username: "dragonmaster",
    displayName: "Dragon Master",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dragon",
    bio: "Creator of Mythical Beasts. Gaming NFT enthusiast.",
    verified: true,
    nftCount: 89,
    collectionCount: 2,
    followersCount: 8900,
    joinedAt: new Date("2021-06-20").toISOString(),
  },
  {
    address: "0x9876543210987654321098765432109876543210",
    username: "samurailord",
    displayName: "Samurai Lord",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=samurai",
    bio: "Cyberpunk art collector and creator. Building the future of digital art.",
    verified: false,
    nftCount: 234,
    collectionCount: 1,
    followersCount: 5600,
    joinedAt: new Date("2020-11-08").toISOString(),
  },
  {
    address: "0xAbCdEf1234567890AbCdEf1234567890AbCdEf12",
    username: "apeartist",
    displayName: "Ape Artist",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ape",
    bio: "Creating neon vibes one ape at a time 🦍",
    verified: true,
    nftCount: 45,
    collectionCount: 1,
    followersCount: 3200,
    joinedAt: new Date("2022-01-10").toISOString(),
  },
  {
    address: "0x1234567890123456789012345678901234567890",
    username: "pixelmaster",
    displayName: "Pixel Master",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pixel",
    bio: "Retro pixel art creator. Inspired by 8-bit era.",
    verified: false,
    nftCount: 67,
    collectionCount: 1,
    followersCount: 1800,
    joinedAt: new Date("2021-09-14").toISOString(),
  },
  {
    address: "0xFedCbA0987654321FedCbA0987654321FedCbA09",
    username: "modernartist",
    displayName: "Modern Artist",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=modern",
    bio: "Abstract digital artist. Exploring the intersection of AI and art.",
    verified: true,
    nftCount: 178,
    collectionCount: 2,
    followersCount: 15300,
    joinedAt: new Date("2020-08-22").toISOString(),
  },
  {
    address: "0x5678901234567890123456789012345678901234",
    username: "spacetrader",
    displayName: "Space Trader",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=space",
    bio: "NFT collector and trader. Focus on sci-fi and gaming NFTs.",
    verified: false,
    nftCount: 456,
    collectionCount: 0,
    followersCount: 4500,
    joinedAt: new Date("2021-04-18").toISOString(),
  },
  {
    address: "0x9012345678901234567890123456789012345678",
    username: "metabuilder",
    displayName: "Meta Builder",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=meta",
    bio: "Building the metaverse one plot at a time. Virtual real estate developer.",
    verified: true,
    nftCount: 234,
    collectionCount: 1,
    followersCount: 22100,
    joinedAt: new Date("2020-12-05").toISOString(),
  },
];

/**
 * Search NFTs
 */
export async function searchNFTs(
  query: string,
  filters?: {
    category?: string;
    priceRange?: PriceRange;
    sortBy?: SortOption;
  }
): Promise<SearchResponse<MarketplaceNFT>> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Get all NFTs
  const allNFTs = await getMarketplaceNFTs(filters);

  // Filter by search query
  const searchLower = query.toLowerCase();
  const results = allNFTs.filter(
    (nft) =>
      nft.name.toLowerCase().includes(searchLower) ||
      nft.collection.name.toLowerCase().includes(searchLower) ||
      nft.creator.name.toLowerCase().includes(searchLower) ||
      nft.category.toLowerCase().includes(searchLower)
  );

  return {
    results,
    total: results.length,
    query,
    type: "nft",
  };
}

/**
 * Search Collections
 */
export async function searchCollections(
  query: string,
  filters?: {
    category?: string;
    verified?: boolean;
  }
): Promise<SearchResponse<CollectionResult>> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let results = [...MOCK_COLLECTIONS];

  // Filter by search query
  if (query) {
    const searchLower = query.toLowerCase();
    results = results.filter(
      (collection) =>
        collection.name.toLowerCase().includes(searchLower) ||
        collection.description.toLowerCase().includes(searchLower) ||
        collection.category.toLowerCase().includes(searchLower) ||
        collection.owner.name?.toLowerCase().includes(searchLower)
    );
  }

  // Filter by category
  if (filters?.category && filters.category !== "all") {
    results = results.filter(
      (collection) => collection.category === filters.category
    );
  }

  return {
    results,
    total: results.length,
    query,
    type: "collection",
  };
}

/**
 * Search Users
 */
export async function searchUsers(
  query: string,
  filters?: {
    verified?: boolean;
    minFollowers?: number;
  }
): Promise<SearchResponse<UserResult>> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let results = [...MOCK_USERS];

  // Filter by search query
  if (query) {
    const searchLower = query.toLowerCase();
    results = results.filter(
      (user) =>
        user.username?.toLowerCase().includes(searchLower) ||
        user.displayName?.toLowerCase().includes(searchLower) ||
        user.address.toLowerCase().includes(searchLower) ||
        user.bio?.toLowerCase().includes(searchLower)
    );
  }

  return {
    results,
    total: results.length,
    query,
    type: "user",
  };
}

/**
 * Unified search function
 */
export async function search(
  query: string,
  type: SearchType = "nft",
  filters?: Record<string, unknown>
): Promise<SearchResponse> {
  switch (type) {
    case "nft":
      return searchNFTs(query, filters as Parameters<typeof searchNFTs>[1]);
    case "collection":
      return searchCollections(
        query,
        filters as Parameters<typeof searchCollections>[1]
      );
    case "user":
      return searchUsers(query, filters as Parameters<typeof searchUsers>[1]);
    default:
      throw new Error(`Unknown search type: ${type}`);
  }
}
