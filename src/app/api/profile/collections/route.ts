// src/app/api/profile/collections/route.ts
/**
 * Profile Collections API Route
 * Returns collections owned by the currently logged-in user
 */

import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import type { Collection, CollectionCategory } from "@/lib/types/collections";

// Generate mock collections for the logged-in user
const generateUserCollections = (
  userId: string,
  userName: string,
  userAvatar?: string
): Collection[] => {
  const categories: CollectionCategory[] = [
    "Art",
    "Photography",
    "Gaming",
    "Music",
    "Sports",
    "Utility",
  ];

  const userCollections: Collection[] = [
    {
      id: "user-1",
      name: "My Digital Art Collection",
      bannerUrl: "https://picsum.photos/seed/my-art/800/300",
      creator: {
        name: userName,
        avatarUrl: userAvatar,
      },
      totalItems: 45,
      totalVolume: 12.5,
      category: "Art",
      verified: true,
      featured: false,
      trending: true,
      createdAt: "2025-01-15",
    },
    {
      id: "user-2",
      name: "Photography Masters",
      bannerUrl: "https://picsum.photos/seed/my-photos/800/300",
      creator: {
        name: userName,
        avatarUrl: userAvatar,
      },
      totalItems: 32,
      totalVolume: 8.3,
      category: "Photography",
      verified: false,
      featured: false,
      trending: false,
      createdAt: "2025-02-20",
    },
    {
      id: "user-3",
      name: "Gaming NFTs Pro",
      bannerUrl: "https://picsum.photos/seed/my-gaming/800/300",
      creator: {
        name: userName,
        avatarUrl: userAvatar,
      },
      totalItems: 67,
      totalVolume: 25.7,
      category: "Gaming",
      verified: true,
      featured: true,
      trending: true,
      createdAt: "2024-12-10",
    },
    {
      id: "user-4",
      name: "Music Collectibles",
      bannerUrl: "https://picsum.photos/seed/my-music/800/300",
      creator: {
        name: userName,
        avatarUrl: userAvatar,
      },
      totalItems: 28,
      totalVolume: 15.2,
      category: "Music",
      verified: false,
      featured: false,
      trending: false,
      createdAt: "2025-03-05",
    },
    {
      id: "user-5",
      name: "Sports Legends",
      bannerUrl: "https://picsum.photos/seed/my-sports/800/300",
      creator: {
        name: userName,
        avatarUrl: userAvatar,
      },
      totalItems: 54,
      totalVolume: 33.8,
      category: "Sports",
      verified: true,
      featured: false,
      trending: true,
      createdAt: "2025-01-28",
    },
  ];

  return userCollections;
};

export async function GET(request: Request) {
  try {
    // Get authenticated session - auth() automatically handles cookies in Next.js 15
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 }
      );
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const { searchParams } = new URL(request.url);

    // Parse query parameters
    const category = (searchParams.get("category") ||
      "All") as CollectionCategory;
    const sortBy = searchParams.get("sort") || "newest";

    // Get user's collections with creator info
    const userCollections = generateUserCollections(
      session.user.id!,
      session.user.name || "Anonymous",
      session.user.image || undefined
    );

    // Filter by category
    let filteredCollections = userCollections;
    if (category !== "All") {
      filteredCollections = filteredCollections.filter(
        (c: Collection) => c.category === category
      );
    }

    // Sort collections
    switch (sortBy) {
      case "volume-high":
        filteredCollections.sort(
          (a: Collection, b: Collection) => b.totalVolume - a.totalVolume
        );
        break;
      case "volume-low":
        filteredCollections.sort(
          (a: Collection, b: Collection) => a.totalVolume - b.totalVolume
        );
        break;
      case "newest":
        filteredCollections.sort(
          (a: Collection, b: Collection) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "popular":
        filteredCollections.sort(
          (a: Collection, b: Collection) => b.totalItems - a.totalItems
        );
        break;
    }

    return NextResponse.json({
      collections: filteredCollections,
      total: filteredCollections.length,
    });
  } catch (error) {
    console.error("Error fetching profile collections:", error);
    return NextResponse.json(
      { error: "Failed to fetch collections" },
      { status: 500 }
    );
  }
}
