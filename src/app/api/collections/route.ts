// src/app/api/collections/route.ts
/**
 * Collections API Route
 * Returns collections with full filter, sort, and pagination support
 */

import { NextResponse } from "next/server";
import type {
  Collection,
  CollectionSortOption,
  CollectionCategory,
} from "@/lib/types/collections";

// Generate 50+ mock collections
const generateMockCollections = (): Collection[] => {
  const categories: CollectionCategory[] = [
    "Art",
    "Photography",
    "Gaming",
    "Music",
    "Sports",
    "Utility",
  ];
  const creators = [
    "Alice",
    "Bob",
    "Carol",
    "Dave",
    "Eve",
    "Frank",
    "Grace",
    "Heidi",
    "Ivan",
    "Jane",
    "Karl",
    "Lara",
    "Mike",
    "Nina",
    "Oscar",
    "Paula",
    "Quinn",
    "Rita",
    "Sam",
    "Tina",
    "Umar",
    "Vera",
    "Will",
    "Xena",
    "Yara",
    "Zack",
  ];

  const collectionNames = [
    "CyberPunks Elite",
    "Pixel Warriors",
    "CryptoKitties Genesis",
    "Generative Dreams",
    "Rare Pepe Collection",
    "Photo Masters",
    "Gaming Legends Pro",
    "AI Art Revolution",
    "Symphony NFT",
    "Beat Drops",
    "Sports Legends",
    "MVP Moments",
    "Metaverse Keys",
    "Access Passes",
    "Abstract Visions",
    "Digital Renaissance",
    "Street Art NFT",
    "Pop Culture Icons",
    "Nature Wonders",
    "Urban Lens",
    "RPG Heroes",
    "FPS Legends",
    "Strategy Masters",
    "Anime Collection",
    "Portrait Gallery",
    "Landscape Masters",
    "Wildlife Photography",
    "Architecture Art",
    "Electronic Beats",
    "Jazz Sessions",
    "Rock Legends",
    "Classical Moments",
    "Basketball Stars",
    "Football Icons",
    "Tennis Champions",
    "Olympic Moments",
    "DeFi Tokens",
    "DAO Memberships",
    "Event Tickets",
    "Collectible Cards",
    "Sci-Fi Universe",
    "Fantasy Realm",
    "Horror Collection",
    "Mystery Box",
    "Vintage Cars",
    "Modern Art",
    "Pixel Perfect",
    "Glitch Art",
    "3D Sculptures",
    "Digital Paintings",
    "Mixed Media",
    "Experimental Art",
  ];

  return collectionNames.map((name, index) => ({
    id: String(index + 1),
    name,
    bannerUrl: `https://picsum.photos/seed/${name.replace(
      /\s+/g,
      "-"
    )}/800/300`,
    creator: {
      name: creators[index % creators.length],
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${
        creators[index % creators.length]
      }`,
    },
    totalItems: Math.floor(Math.random() * 900) + 100,
    totalVolume: parseFloat((Math.random() * 300 + 10).toFixed(1)),
    category: categories[index % categories.length],
    verified: Math.random() > 0.4,
    featured: index < 8,
    trending: Math.random() > 0.6,
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 120) * 24 * 60 * 60 * 1000
    )
      .toISOString()
      .split("T")[0],
  }));
};

const mockCollections = generateMockCollections();

export async function GET(request: Request) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const { searchParams } = new URL(request.url);

  // Parse query parameters
  const offset = parseInt(searchParams.get("offset") || "0", 10);
  const limit = parseInt(searchParams.get("limit") || "20", 10);
  const category = (searchParams.get("category") ||
    "All") as CollectionCategory;
  const trending = searchParams.get("trending") === "true";
  const verified = searchParams.get("verified") === "true";
  const sortBy = (searchParams.get("sort") ||
    "volume-high") as CollectionSortOption;
  const featured = searchParams.get("featured") === "true";

  // Filter collections
  let filteredCollections = [...mockCollections];

  if (category !== "All") {
    filteredCollections = filteredCollections.filter(
      (c) => c.category === category
    );
  }

  if (trending) {
    filteredCollections = filteredCollections.filter((c) => c.trending);
  }

  if (verified) {
    filteredCollections = filteredCollections.filter((c) => c.verified);
  }

  if (featured) {
    filteredCollections = filteredCollections.filter((c) => c.featured);
  }

  // Sort collections
  switch (sortBy) {
    case "volume-high":
      filteredCollections.sort((a, b) => b.totalVolume - a.totalVolume);
      break;
    case "volume-low":
      filteredCollections.sort((a, b) => a.totalVolume - b.totalVolume);
      break;
    case "newest":
      filteredCollections.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "popular":
      filteredCollections.sort((a, b) => b.totalItems - a.totalItems);
      break;
  }

  // Calculate pagination
  const total = filteredCollections.length;
  const paginatedCollections = filteredCollections.slice(
    offset,
    offset + limit
  );
  const hasMore = offset + limit < total;

  // Return response
  return NextResponse.json({
    collections: paginatedCollections,
    total,
    offset,
    limit,
    hasMore,
  });
}
