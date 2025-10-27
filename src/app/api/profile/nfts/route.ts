/**
 * Profile NFTs API Route
 * Returns NFTs owned by the connected wallet address
 */

import { NextRequest, NextResponse } from "next/server";

export interface NFTItem {
  id: string;
  title: string;
  image: string;
  price: string;
  creator: {
    name: string;
    avatar: string;
  };
  collection?: string;
  listed?: boolean;
}

// Mock NFT data
const mockNFTs: NFTItem[] = [
  {
    id: "1",
    title: "Cosmic Cat #1234",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
    price: "2.5 ETH",
    creator: {
      name: "CryptoArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=crypto",
    },
    collection: "Metaverse Dreams",
    listed: true,
  },
  {
    id: "2",
    title: "Digital Sunset #567",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop",
    price: "1.8 ETH",
    creator: {
      name: "PixelMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pixel",
    },
    collection: "Digital Kingdoms",
    listed: false,
  },
  {
    id: "3",
    title: "Neon Warrior #890",
    image:
      "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop",
    price: "3.2 ETH",
    creator: {
      name: "FutureVision",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=future",
    },
    collection: "Neon Warriors",
    listed: true,
  },
  {
    id: "4",
    title: "Abstract Mind #345",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop",
    price: "0.9 ETH",
    creator: {
      name: "AbstractArt",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=abstract",
    },
    collection: "Crypto Punks Legacy",
    listed: false,
  },
  {
    id: "5",
    title: "Galaxy Explorer #123",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop",
    price: "4.1 ETH",
    creator: {
      name: "SpaceCreator",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=space",
    },
    collection: "Space Odyssey",
    listed: true,
  },
  {
    id: "6",
    title: "Cyber Punk Girl #777",
    image:
      "https://images.unsplash.com/photo-1633020579896-d6c5e0e0f3e7?w=400&h=400&fit=crop",
    price: "2.0 ETH",
    creator: {
      name: "CyberNation",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cyber",
    },
    collection: "Neon Warriors",
    listed: false,
  },
];

export async function GET(request: NextRequest) {
  try {
    // Get wallet address from query params
    const searchParams = request.nextUrl.searchParams;
    const address = searchParams.get("address");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // In a real app, filter NFTs by wallet address
    // For now, return all mock NFTs
    return NextResponse.json({
      success: true,
      data: mockNFTs,
      count: mockNFTs.length,
      message: "NFTs fetched successfully",
    });
  } catch (error) {
    console.error("Error fetching NFTs:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch NFTs",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
