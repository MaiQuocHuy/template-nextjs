/**
 * Collection Detail API Route
 * Returns detailed information about a specific collection owned by the user
 * Route: /api/profile/collections/:id
 */

import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import type { Collection } from "@/lib/types/collections";

// Extended collection type with additional details
export interface CollectionDetail extends Collection {
  description: string;
  owner: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
  stats: {
    totalItems: number;
    owners: number;
    volume: number;
    floorPrice: number;
  };
  items: NFTItem[];
  activity: ActivityItem[];
}

export interface NFTItem {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  currency: string;
  owner: {
    name: string;
    avatarUrl?: string;
  };
  listed: boolean;
  rarity?: string;
}

export interface ActivityItem {
  id: string;
  type: "minted" | "listed" | "sold" | "transferred";
  from?: string;
  to?: string;
  price?: number;
  currency?: string;
  timestamp: string;
  nftName: string;
}

// Mock data generator for collection details
const generateCollectionDetail = (
  id: string,
  userId: string,
  userName: string,
  userAvatar?: string
): CollectionDetail => {
  const collections: Record<string, Partial<CollectionDetail>> = {
    "user-1": {
      name: "My Digital Art Collection",
      description:
        "A curated collection of digital art pieces exploring the intersection of technology and creativity. Each piece represents a unique vision of the digital age.",
      bannerUrl: "https://picsum.photos/seed/my-art/1200/400",
      category: "Art",
      verified: true,
      trending: true,
      createdAt: "2025-01-15",
    },
    "user-2": {
      name: "Photography Masters",
      description:
        "Professional photography collection featuring stunning landscapes, portraits, and urban scenes captured around the world.",
      bannerUrl: "https://picsum.photos/seed/my-photos/1200/400",
      category: "Photography",
      verified: false,
      trending: false,
      createdAt: "2025-02-20",
    },
    "user-3": {
      name: "Gaming NFTs Pro",
      description:
        "Exclusive gaming assets including rare characters, weapons, and in-game items. Perfect for collectors and gamers.",
      bannerUrl: "https://picsum.photos/seed/my-gaming/1200/400",
      category: "Gaming",
      verified: true,
      trending: true,
      createdAt: "2024-12-10",
    },
    "user-4": {
      name: "Music Collectibles",
      description:
        "Limited edition music NFTs featuring album art, concert tickets, and exclusive backstage passes from top artists.",
      bannerUrl: "https://picsum.photos/seed/my-music/1200/400",
      category: "Music",
      verified: false,
      trending: false,
      createdAt: "2025-03-05",
    },
    "user-5": {
      name: "Sports Legends",
      description:
        "Iconic moments from sports history immortalized as NFTs. Featuring legendary athletes and unforgettable plays.",
      bannerUrl: "https://picsum.photos/seed/my-sports/1200/400",
      category: "Sports",
      verified: true,
      trending: true,
      createdAt: "2025-01-28",
    },
  };

  const baseCollection = collections[id] || collections["user-1"];

  // Generate NFT items
  const itemCount = Math.floor(Math.random() * 20) + 10;
  const items: NFTItem[] = Array.from({ length: itemCount }, (_, i) => ({
    id: `${id}-item-${i + 1}`,
    name: `${baseCollection.name} #${i + 1}`,
    imageUrl: `https://picsum.photos/seed/${id}-${i}/400/400`,
    price: parseFloat((Math.random() * 5 + 0.1).toFixed(2)),
    currency: "ETH",
    owner: {
      name: userName,
      avatarUrl: userAvatar,
    },
    listed: Math.random() > 0.5,
    rarity: ["Common", "Uncommon", "Rare", "Epic", "Legendary"][
      Math.floor(Math.random() * 5)
    ],
  }));

  // Generate activity
  const activities: ActivityItem[] = Array.from({ length: 10 }, (_, i) => {
    const types: ActivityItem["type"][] = [
      "minted",
      "listed",
      "sold",
      "transferred",
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    const item = items[Math.floor(Math.random() * items.length)];

    return {
      id: `activity-${i + 1}`,
      type,
      from: type === "minted" ? undefined : "Previous Owner",
      to: type === "sold" || type === "transferred" ? userName : undefined,
      price: type === "sold" || type === "listed" ? item.price : undefined,
      currency: type === "sold" || type === "listed" ? "ETH" : undefined,
      timestamp: new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
      ).toISOString(),
      nftName: item.name,
    };
  });

  return {
    id,
    name: baseCollection.name!,
    description: baseCollection.description!,
    bannerUrl: baseCollection.bannerUrl!,
    category: baseCollection.category!,
    verified: baseCollection.verified!,
    featured: false,
    trending: baseCollection.trending!,
    createdAt: baseCollection.createdAt!,
    creator: {
      name: userName,
      avatarUrl: userAvatar,
    },
    owner: {
      id: userId,
      name: userName,
      avatarUrl: userAvatar,
    },
    totalItems: itemCount,
    totalVolume: parseFloat(
      items.reduce((sum, item) => sum + item.price, 0).toFixed(2)
    ),
    stats: {
      totalItems: itemCount,
      owners: 1, // Single owner for now
      volume: parseFloat(
        items.reduce((sum, item) => sum + item.price, 0).toFixed(2)
      ),
      floorPrice: Math.min(...items.map((item) => item.price)),
    },
    items,
    activity: activities.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    ),
  };
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get authenticated session - auth() automatically handles cookies
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 }
      );
    }

    // Await params in Next.js 15
    const { id } = await params;

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Generate collection details
    const collectionDetail = generateCollectionDetail(
      id,
      session.user.id!,
      session.user.name || "Anonymous",
      session.user.image || undefined
    );

    // Check if collection exists (in real app, check database)
    const validCollectionIds = [
      "user-1",
      "user-2",
      "user-3",
      "user-4",
      "user-5",
    ];
    if (!validCollectionIds.includes(id)) {
      return NextResponse.json(
        { error: "Collection not found" },
        { status: 404 }
      );
    }

    // Verify ownership (in real app, check database)
    // For now, we'll assume all collections belong to the logged-in user
    if (collectionDetail.owner.id !== session.user.id) {
      return NextResponse.json(
        { error: "You do not own this collection" },
        { status: 403 }
      );
    }

    return NextResponse.json({
      collection: collectionDetail,
      success: true,
    });
  } catch (error) {
    console.error("Error fetching collection details:", error);
    return NextResponse.json(
      { error: "Failed to fetch collection details" },
      { status: 500 }
    );
  }
}
