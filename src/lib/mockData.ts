/**
 * Mock Data for NFT Marketplace
 * Contains featured NFTs, trending collections, and category data
 */

import type {
  Collection,
  NFTItem as SharedNFTItem,
  Category as SharedCategory,
} from "@/lib/types/shared";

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

export type { Collection };

export interface Category {
  id: string;
  name: string;
  icon: string;
  count?: number;
}

export const featuredNFTs: NFTItem[] = [
  {
    id: "1",
    title: "Cyberpunk Cat #2847",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
    price: "1.25 ETH",
    creator: {
      name: "CryptoArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoArtist",
    },
  },
  {
    id: "2",
    title: "Digital Dreams #0089",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop",
    price: "2.5 ETH",
    creator: {
      name: "DigitalDreamer",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DigitalDreamer",
    },
  },
  {
    id: "3",
    title: "Abstract Vision",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop",
    price: "0.85 ETH",
    creator: {
      name: "AbstractMind",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AbstractMind",
    },
  },
  {
    id: "4",
    title: "Neon Genesis #4521",
    image:
      "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop",
    price: "3.2 ETH",
    creator: {
      name: "NeonCreator",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NeonCreator",
    },
  },
  {
    id: "5",
    title: "Cosmic Warrior",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop",
    price: "1.8 ETH",
    creator: {
      name: "CosmicArts",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CosmicArts",
    },
  },
  {
    id: "6",
    title: "Pixel Paradise #777",
    image:
      "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
    price: "0.95 ETH",
    creator: {
      name: "PixelMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PixelMaster",
    },
  },
  {
    id: "7",
    title: "Future Cityscape",
    image:
      "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=400&fit=crop",
    price: "2.1 ETH",
    creator: {
      name: "FutureVision",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FutureVision",
    },
  },
  {
    id: "8",
    title: "Ethereal Being",
    image:
      "https://images.unsplash.com/photo-1633020579896-d6c5e0e0f3e7?w=400&h=400&fit=crop",
    price: "1.5 ETH",
    creator: {
      name: "EtherealArt",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=EtherealArt",
    },
  },
];

export const trendingCollections: Collection[] = [
  {
    id: "1",
    name: "Metaverse Dreams",
    description: "A collection of futuristic digital art",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&h=800&fit=crop",
    itemsCount: 10000,
    floorPrice: "0.5 ETH",
    creator: "0x1234...5678",
  },
  {
    id: "2",
    name: "Crypto Punks Legacy",
    description: "Iconic pixel art collectibles",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
    itemsCount: 8500,
    floorPrice: "2.3 ETH",
    creator: "0x2345...6789",
  },
  {
    id: "3",
    name: "Digital Kingdoms",
    description: "Fantasy-themed NFT collection",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&h=800&fit=crop",
    itemsCount: 5000,
    floorPrice: "1.2 ETH",
    creator: "0x3456...7890",
  },
  {
    id: "4",
    name: "Neon Warriors",
    description: "Cyberpunk warriors of the future",
    image:
      "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800&h=800&fit=crop",
    itemsCount: 7200,
    floorPrice: "0.8 ETH",
    creator: "0x4567...8901",
  },
  {
    id: "5",
    name: "Abstract Visions",
    description: "Abstract digital art masterpieces",
    image:
      "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=800&h=800&fit=crop",
    itemsCount: 3000,
    floorPrice: "1.5 ETH",
    creator: "0x5678...9012",
  },
];

export const categories: Category[] = [
  {
    id: "1",
    name: "Art",
    icon: "Palette",
    count: 12450,
  },
  {
    id: "2",
    name: "Music",
    icon: "Music",
    count: 8320,
  },
  {
    id: "3",
    name: "Games",
    icon: "Gamepad2",
    count: 15680,
  },
  {
    id: "4",
    name: "Photography",
    icon: "Camera",
    count: 6540,
  },
  {
    id: "5",
    name: "Sports",
    icon: "Trophy",
    count: 4230,
  },
  {
    id: "6",
    name: "Collectibles",
    icon: "Gem",
    count: 9870,
  },
];

export const stats = {
  totalItems: "2.5M+",
  totalCreators: "100K+",
  totalVolume: "1.2B ETH",
  floorPrice: "0.5 ETH",
};
