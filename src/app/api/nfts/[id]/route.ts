/**
 * API Route: Get Single NFT
 * GET /api/nfts/[id]
 * Returns NFT details with collection information
 */

import { NextRequest, NextResponse } from "next/server";

export interface NFTDetailItem {
  id: string;
  title: string;
  image: string;
  price: string;
  creator: {
    name: string;
    avatar: string;
  };
  collectionId?: string;
  collection?: string;
  listed?: boolean;
  description?: string;
  attributes?: Array<{ trait_type: string; value: string }>;
}

// Mock NFT database
const mockNFTs: Record<string, NFTDetailItem> = {
  "1": {
    id: "1",
    title: "Cyberpunk Cat #2847",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
    price: "1.25",
    creator: {
      name: "CryptoArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoArtist",
    },
    collectionId: "1",
    collection: "Cyberpunk Cats",
    listed: false,
    description:
      "A unique cyberpunk-themed cat NFT with rare attributes and futuristic aesthetics.",
    attributes: [
      { trait_type: "Background", value: "Neon City" },
      { trait_type: "Eyes", value: "Laser" },
      { trait_type: "Accessories", value: "Cybernetic Implants" },
    ],
  },
  "2": {
    id: "2",
    title: "Abstract Dream #5672",
    image:
      "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=800&h=800&fit=crop",
    price: "2.1",
    creator: {
      name: "DigitalDreamer",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DigitalDreamer",
    },
    collectionId: "2",
    collection: "Abstract Dreams",
    listed: true,
    description:
      "Mesmerizing abstract art that captures the essence of digital dreams and imagination.",
    attributes: [
      { trait_type: "Style", value: "Abstract" },
      { trait_type: "Colors", value: "Vibrant" },
      { trait_type: "Mood", value: "Dreamy" },
    ],
  },
  "3": {
    id: "3",
    title: "Cosmic Voyage #1234",
    image:
      "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&h=800&fit=crop",
    price: "3.5",
    creator: {
      name: "SpaceExplorer",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SpaceExplorer",
    },
    collectionId: "3",
    collection: "Cosmic Voyages",
    listed: false,
    description:
      "Embark on an interstellar journey with this stunning cosmic artwork.",
    attributes: [
      { trait_type: "Theme", value: "Space" },
      { trait_type: "Rarity", value: "Epic" },
      { trait_type: "Generation", value: "Gen 1" },
    ],
  },
  "4": {
    id: "4",
    title: "Neon Warrior #8901",
    image:
      "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=800&fit=crop",
    price: "1.8",
    creator: {
      name: "NeonMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NeonMaster",
    },
    collectionId: "4",
    collection: "Neon Warriors",
    listed: false,
    description:
      "A fierce warrior illuminated by neon lights in a dystopian future.",
    attributes: [
      { trait_type: "Weapon", value: "Energy Sword" },
      { trait_type: "Armor", value: "Cyber Suit" },
      { trait_type: "Power Level", value: "9000+" },
    ],
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const nft = mockNFTs[id];

    if (!nft) {
      return NextResponse.json(
        {
          success: false,
          message: "NFT not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: nft,
      message: "NFT retrieved successfully",
    });
  } catch (error) {
    console.error("Error fetching NFT:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch NFT",
      },
      { status: 500 }
    );
  }
}
