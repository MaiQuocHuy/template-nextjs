/**
 * Marketplace API
 * Mock API for NFT marketplace data
 */

import { useItemListings } from "@/hooks";
import type {
  MarketplaceNFT,
  SortOption,
  PriceRange,
} from "@/lib/types/marketplace";
import { ItemListed_OrderBy } from "../graphql/generated";

/**
 * Mock marketplace NFT database
 */
const MARKETPLACE_NFTS: MarketplaceNFT[] = [
  {
    id: "1",
    name: "Cosmic Voyager #2847",
    title: "Cosmic Voyager #2847",
    image: "https://picsum.photos/seed/cosmic-2847/800/800",
    price: "2.5",
    currency: "ETH",
    owner: {
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb7",
      name: "CryptoCollector",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=collector",
    },
    creator: {
      name: "ArtistPro",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist",
    },
    collection: {
      id: "cosmic-voyagers",
      name: "Cosmic Voyagers",
    },
    category: "Art",
    featured: true,
    listedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 245,
    views: 1520,
  },
  {
    id: "2",
    name: "Digital Dragon #1523",
    title: "Digital Dragon #1523",
    image: "https://picsum.photos/seed/dragon-1523/800/800",
    price: "5.0",
    currency: "ETH",
    owner: {
      address: "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199",
    },
    creator: {
      name: "DragonMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dragon",
    },
    collection: {
      id: "mythical-beasts",
      name: "Mythical Beasts",
    },
    category: "Gaming",
    featured: true,
    listedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 892,
    views: 3450,
  },
  {
    id: "3",
    name: "Cyber Samurai #777",
    title: "Cyber Samurai #777",
    image: "https://picsum.photos/seed/samurai-777/800/800",
    price: "3.8",
    currency: "ETH",
    owner: {
      address: "0x9876543210987654321098765432109876543210",
      name: "SamuraiLord",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=samurai",
    },
    creator: {
      name: "NeonArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=neon",
    },
    collection: {
      id: "cyber-warriors",
      name: "Cyber Warriors",
    },
    category: "Art",
    featured: true,
    listedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 567,
    views: 2340,
  },
  {
    id: "4",
    name: "Neon Ape #0042",
    title: "Neon Ape #0042",
    image: "https://picsum.photos/seed/neon-ape-42/800/800",
    price: "1.2",
    currency: "ETH",
    owner: {
      address: "0xAbCdEf1234567890AbCdEf1234567890AbCdEf12",
    },
    creator: {
      name: "ApeArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ape",
    },
    collection: {
      id: "neon-apes",
      name: "Neon Apes",
    },
    category: "PFP",
    featured: false,
    listedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    likes: 123,
    views: 890,
  },
  {
    id: "5",
    name: "Pixel Punk #9999",
    title: "Pixel Punk #9999",
    image: "https://picsum.photos/seed/pixel-punk-9999/800/800",
    price: "0.5",
    currency: "ETH",
    owner: {
      address: "0x1234567890123456789012345678901234567890",
      name: "PixelMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pixel",
    },
    creator: {
      name: "RetroArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=retro",
    },
    collection: {
      id: "pixel-punks",
      name: "Pixel Punks",
    },
    category: "PFP",
    featured: false,
    listedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    likes: 456,
    views: 1234,
  },
  {
    id: "6",
    name: "Abstract Dream #305",
    title: "Abstract Dream #305",
    image: "https://picsum.photos/seed/abstract-305/800/800",
    price: "7.5",
    currency: "ETH",
    owner: {
      address: "0xFedCbA0987654321FedCbA0987654321FedCbA09",
    },
    creator: {
      name: "ModernArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=modern",
    },
    collection: {
      id: "abstract-dreams",
      name: "Abstract Dreams",
    },
    category: "Art",
    featured: true,
    listedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    likes: 1245,
    views: 5670,
  },
  {
    id: "7",
    name: "Space Explorer #1111",
    title: "Space Explorer #1111",
    image: "https://picsum.photos/seed/space-1111/800/800",
    price: "2.2",
    currency: "ETH",
    owner: {
      address: "0x5678901234567890123456789012345678901234",
      name: "SpaceTrader",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=space",
    },
    creator: {
      name: "CosmicCreator",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cosmic",
    },
    collection: {
      id: "space-explorers",
      name: "Space Explorers",
    },
    category: "Gaming",
    featured: false,
    listedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    likes: 678,
    views: 2345,
  },
  {
    id: "8",
    name: "Virtual Land #5050",
    title: "Virtual Land #5050",
    image: "https://picsum.photos/seed/virtual-5050/800/800",
    price: "12.0",
    currency: "ETH",
    owner: {
      address: "0x9012345678901234567890123456789012345678",
    },
    creator: {
      name: "MetaBuilder",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=meta",
    },
    collection: {
      id: "virtual-lands",
      name: "Virtual Lands",
    },
    category: "Metaverse",
    featured: false,
    listedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    likes: 345,
    views: 1890,
  },
  {
    id: "9",
    name: "Music NFT #0808",
    title: "Music NFT #0808",
    image: "https://picsum.photos/seed/music-808/800/800",
    price: "0.8",
    currency: "ETH",
    owner: {
      address: "0x3456789012345678901234567890123456789012",
      name: "BeatCollector",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=beat",
    },
    creator: {
      name: "SoundArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sound",
    },
    collection: {
      id: "music-nfts",
      name: "Music NFTs",
    },
    category: "Music",
    featured: false,
    listedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    likes: 234,
    views: 1123,
  },
  {
    id: "10",
    name: "Fashion Avatar #7777",
    title: "Fashion Avatar #7777",
    image: "https://picsum.photos/seed/fashion-7777/800/800",
    price: "1.5",
    currency: "ETH",
    owner: {
      address: "0x7890123456789012345678901234567890123456",
    },
    creator: {
      name: "StyleDesigner",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=style",
    },
    collection: {
      id: "fashion-avatars",
      name: "Fashion Avatars",
    },
    category: "PFP",
    featured: false,
    listedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    likes: 567,
    views: 1678,
  },
  {
    id: "11",
    name: "Quantum Art #3333",
    title: "Quantum Art #3333",
    image: "https://picsum.photos/seed/quantum-3333/800/800",
    price: "4.2",
    currency: "ETH",
    owner: {
      address: "0x2345678901234567890123456789012345678901",
      name: "QuantumCollector",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=quantum",
    },
    creator: {
      name: "ScientificArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=scientific",
    },
    collection: {
      id: "quantum-art",
      name: "Quantum Art",
    },
    category: "Art",
    featured: false,
    listedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    likes: 789,
    views: 2890,
  },
  {
    id: "12",
    name: "Robot Warriors #0001",
    title: "Robot Warriors #0001",
    image: "https://picsum.photos/seed/robot-001/800/800",
    price: "9.5",
    currency: "ETH",
    owner: {
      address: "0x6789012345678901234567890123456789012345",
    },
    creator: {
      name: "MechDesigner",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mech",
    },
    collection: {
      id: "robot-warriors",
      name: "Robot Warriors",
    },
    category: "Gaming",
    featured: true,
    listedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    likes: 1456,
    views: 4567,
  },
];

/**
 * Get all marketplace NFTs with optional filtering and sorting
 */
export async function getMarketplaceNFTs(params?: {
  search?: string;
  category?: string;
  priceRange?: PriceRange;
  sortBy?: SortOption;
  limit?: number;
}): Promise<MarketplaceNFT[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...MARKETPLACE_NFTS];

  // Filter by search
  if (params?.search) {
    const searchLower = params.search.toLowerCase();
    filtered = filtered.filter(
      (nft) =>
        nft.name.toLowerCase().includes(searchLower) ||
        nft.collection.name.toLowerCase().includes(searchLower) ||
        nft.creator.name.toLowerCase().includes(searchLower)
    );
  }

  // Filter by category
  if (params?.category && params.category !== "all") {
    filtered = filtered.filter((nft) => nft.category === params.category);
  }

  // Filter by price range
  if (params?.priceRange && params.priceRange !== "all") {
    const [min, max] = params.priceRange.split("-").map(Number);
    filtered = filtered.filter((nft) => {
      const price = parseFloat(nft.price);
      if (max) {
        return price >= min && price <= max;
      } else {
        // '10+' case
        return price >= min;
      }
    });
  }

  // Sort
  if (params?.sortBy) {
    switch (params.sortBy) {
      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime()
        );
        break;
      case "price-low":
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case "price-high":
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case "popular":
        filtered.sort((a, b) => b.likes - a.likes);
        break;
    }
  } else {
    // Default sort by newest
    filtered.sort(
      (a, b) => new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime()
    );
  }

  // Limit results
  if (params?.limit) {
    filtered = filtered.slice(0, params.limit);
  }

  return filtered;
}

/**
 * Get featured NFTs
 */
export async function getFeaturedNFTs(limit = 4) {
  // await new Promise((resolve) => setTimeout(resolve, 200));
  const { data: itemListings } = useItemListings();
  return itemListings?.slice(0, limit) || [];
}

/**
 * Get available categories with counts
 */
export async function getCategories(): Promise<
  Array<{ name: string; count: number }>
> {
  await new Promise((resolve) => setTimeout(resolve, 100));

  const categoryCounts = MARKETPLACE_NFTS.reduce((acc, nft) => {
    acc[nft.category] = (acc[nft.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(categoryCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Get marketplace statistics
 */
export async function getMarketplaceStats() {
  await new Promise((resolve) => setTimeout(resolve, 150));

  return {
    totalNFTs: MARKETPLACE_NFTS.length,
    totalVolume: MARKETPLACE_NFTS.reduce(
      (sum, nft) => sum + parseFloat(nft.price),
      0
    ).toFixed(2),
    totalOwners: new Set(MARKETPLACE_NFTS.map((nft) => nft.owner.address)).size,
    totalCollections: new Set(MARKETPLACE_NFTS.map((nft) => nft.collection.id))
      .size,
  };
}
