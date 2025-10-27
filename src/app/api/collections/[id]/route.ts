/**
 * API Route: Get Single Collection
 * GET /api/collections/[id]
 * Returns collection details
 */

import { NextRequest, NextResponse } from "next/server";
import { Collection } from "@/lib/types/shared";

// Mock collection database
const mockCollections: Record<string, Collection> = {
  "1": {
    id: "1",
    name: "Cyberpunk Cats",
    description:
      "A futuristic collection of cyberpunk-themed cats living in neon cities.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
    itemsCount: 10000,
    floorPrice: "0.8 ETH",
    creator: "CryptoArtist",
  },
  "2": {
    id: "2",
    name: "Abstract Dreams",
    description: "Explore the realm of abstract digital art and imagination.",
    image:
      "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=800&h=800&fit=crop",
    itemsCount: 5000,
    floorPrice: "1.5 ETH",
    creator: "DigitalDreamer",
  },
  "3": {
    id: "3",
    name: "Cosmic Voyages",
    description: "Journey through space and time with this cosmic collection.",
    image:
      "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&h=800&fit=crop",
    itemsCount: 7500,
    floorPrice: "2.2 ETH",
    creator: "SpaceExplorer",
  },
  "4": {
    id: "4",
    name: "Neon Warriors",
    description: "Fierce warriors illuminated by the glow of neon lights.",
    image:
      "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=800&fit=crop",
    itemsCount: 8000,
    floorPrice: "1.2 ETH",
    creator: "NeonMaster",
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const collection = mockCollections[id];

    if (!collection) {
      return NextResponse.json(
        {
          success: false,
          message: "Collection not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: collection,
      message: "Collection retrieved successfully",
    });
  } catch (error) {
    console.error("Error fetching collection:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch collection",
      },
      { status: 500 }
    );
  }
}
