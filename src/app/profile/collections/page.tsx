/**
 * Profile Collections Page
 * Displays all NFT collections owned by the currently logged-in user
 * Route: /profile/collections
 */

import * as React from "react";
import { ProfileCollections } from "./components/ProfileCollections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Collections | NFT Marketplace",
  description:
    "View and manage your NFT collections. Create new collections, mint NFTs, and track performance.",
};

export default function ProfileCollectionsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <ProfileCollections />
    </div>
  );
}
