// app/collections/page.tsx
import * as React from "react";
import type { Collection } from "@/lib/types/collections";
import type { Metadata } from "next";
import { Collections } from "./components/Collections";

export const metadata: Metadata = {
  title: "Explore Collections | NFT Marketplace",
  description:
    "Discover trending NFT collections from top creators. Browse art, photography, gaming, and more.",
};

export default async function CollectionsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          Explore Collections
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover trending NFT collections from top creators. Explore art,
          photography, gaming, and more.
        </p>
      </div>
      <Collections />
    </div>
  );
}
