/**
 * NFT API Functions
 * Mock API for NFT data fetching
 */

import type { NFTDetail } from "@/components/organisms/NFTDetailView";

/**
 * Mock NFT database
 */
const MOCK_NFTS: Record<string, NFTDetail> = {
  "1": {
    id: "1",
    title: "Cosmic Voyager #2847",
    description:
      "A mesmerizing journey through the cosmos, this NFT captures the essence of interstellar travel. Each element has been carefully crafted to represent the infinite possibilities of space exploration. This piece is part of the exclusive Cosmic Collection, featuring unique attributes that make it truly one-of-a-kind.",
    price: "2.5",
    currency: "ETH",
    isListed: true,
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
      name: "Cosmic Voyagers",
      floorPrice: "1.8",
    },
    tokenId: "2847",
    contractAddress: "0x1234567890123456789012345678901234567890",
    attributes: [
      { trait_type: "Background", value: "Nebula Purple", rarity: 15 },
      { trait_type: "Body", value: "Cosmic Energy", rarity: 8 },
      { trait_type: "Eyes", value: "Galaxy", rarity: 5 },
      { trait_type: "Accessory", value: "Star Crown", rarity: 3 },
      { trait_type: "Aura", value: "Legendary", rarity: 1 },
      { trait_type: "Power Level", value: "9000+", rarity: 12 },
    ],
    listingExpiry: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
  },
  "2": {
    id: "2",
    title: "Digital Dragon #1523",
    description:
      "An ancient digital dragon awakens from its thousand-year slumber. This legendary creature combines traditional Eastern mythology with cutting-edge digital art. The dragon's scales shimmer with an ethereal glow, representing the fusion of old and new.",
    price: "5.0",
    currency: "ETH",
    isListed: true,
    owner: {
      address: "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199",
    },
    creator: {
      name: "DragonMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dragon",
    },
    collection: {
      name: "Mythical Beasts",
      floorPrice: "3.2",
    },
    tokenId: "1523",
    contractAddress: "0x2345678901234567890123456789012345678901",
    attributes: [
      { trait_type: "Species", value: "Ancient Dragon", rarity: 2 },
      { trait_type: "Element", value: "Fire & Ice", rarity: 4 },
      { trait_type: "Wings", value: "Crystalline", rarity: 6 },
      { trait_type: "Horns", value: "Triple Crown", rarity: 3 },
      { trait_type: "Special", value: "Dual Breath", rarity: 1 },
    ],
    listingExpiry: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
  },
  "3": {
    id: "3",
    title: "Cyber Samurai #777",
    description:
      "Where honor meets technology. This cyber samurai stands at the crossroads of tradition and innovation, wielding both ancient wisdom and futuristic power. A rare piece from the limited Cyber Warriors collection.",
    price: "3.8",
    currency: "ETH",
    isListed: false,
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
      name: "Cyber Warriors",
      floorPrice: "2.9",
    },
    tokenId: "777",
    contractAddress: "0x3456789012345678901234567890123456789012",
    attributes: [
      { trait_type: "Armor", value: "Quantum Steel", rarity: 7 },
      { trait_type: "Weapon", value: "Plasma Katana", rarity: 4 },
      { trait_type: "Helmet", value: "Oni Mask", rarity: 9 },
      { trait_type: "Energy", value: "Blue Lightning", rarity: 11 },
      { trait_type: "Rank", value: "Elite", rarity: 5 },
    ],
  },
};

/**
 * Fetch NFT details by ID
 * @param id - NFT ID
 * @returns NFT detail object or null if not found
 */
export async function getNFTById(id: string): Promise<NFTDetail | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const nft = MOCK_NFTS[id];

  if (!nft) {
    return null;
  }

  return nft;
}

/**
 * Get multiple NFTs by IDs
 * @param ids - Array of NFT IDs
 * @returns Array of NFT details
 */
export async function getNFTsByIds(ids: string[]): Promise<NFTDetail[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return ids
    .map((id) => MOCK_NFTS[id])
    .filter((nft): nft is NFTDetail => nft !== undefined);
}

/**
 * Get all available NFT IDs
 * @returns Array of NFT IDs
 */
export function getAvailableNFTIds(): string[] {
  return Object.keys(MOCK_NFTS);
}
