/**
 * Collection Items Grid Component
 * Responsive grid displaying NFT items from the collection
 * Integrates with search store for real-time filtering
 */

"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, ShoppingCart, Package } from "lucide-react";
import type { NFTItem } from "@/app/api/profile/collections/[id]/route";
import { useCollectionSearchStore } from "@/stores/collection-search-store";
import { EmptySearchState } from "./EmptySearchState";

interface CollectionItemsGridProps {
  items: NFTItem[];
  collectionId: string;
}

export function CollectionItemsGrid({
  items,
  collectionId,
}: CollectionItemsGridProps) {
  const { filteredItems, searchTerm, setAllItems } = useCollectionSearchStore();

  // Initialize store with items on mount
  React.useEffect(() => {
    setAllItems(items);
  }, [items, setAllItems]);

  // Use filtered items from store
  const displayItems = filteredItems.length > 0 ? filteredItems : items;

  // Show empty state if searching and no results
  if (searchTerm && filteredItems.length === 0) {
    return <EmptySearchState searchTerm={searchTerm} />;
  }

  // Show empty state if no items at all
  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <Card className="max-w-md w-full border-dashed">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="rounded-full bg-muted p-6">
                <Package className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">No Items Yet</h3>
                <p className="text-muted-foreground text-sm">
                  Mint NFTs to add items to this collection
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-300">
      {displayItems.map((item, index) => (
        <Card
          key={item.id}
          className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer animate-in fade-in zoom-in"
          style={{
            animationDelay: `${index * 50}ms`,
            animationFillMode: "backwards",
          }}
        >
          <Link href={`/nft/${item.id}`}>
            {/* Image */}
            <div className="relative aspect-square bg-gray-100 dark:bg-gray-800">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                  <Eye className="h-5 w-5 text-white" />
                </div>
                {item.listed && (
                  <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                    <ShoppingCart className="h-5 w-5 text-white" />
                  </div>
                )}
              </div>

              {/* Badges */}
              <div className="absolute top-2 left-2 flex gap-2">
                {item.listed && (
                  <Badge className="bg-green-500 text-white">Listed</Badge>
                )}
                {item.rarity && (
                  <Badge variant="secondary">{item.rarity}</Badge>
                )}
              </div>
            </div>

            {/* Content */}
            <CardContent className="p-4">
              {/* Item Name */}
              <h3 className="font-semibold text-lg mb-2 truncate group-hover:text-primary transition-colors">
                {item.name}
              </h3>

              {/* Owner Info */}
              <div className="flex items-center gap-2 mb-3">
                <Avatar className="h-6 w-6">
                  <AvatarImage
                    src={item.owner.avatarUrl}
                    alt={item.owner.name}
                  />
                  <AvatarFallback className="text-xs">
                    {item.owner.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {item.owner.name}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="font-bold text-lg">
                    {item.price}{" "}
                    <span className="text-sm">{item.currency}</span>
                  </p>
                </div>
                {item.listed && (
                  <Badge variant="outline" className="gap-1">
                    <ShoppingCart className="h-3 w-3" />
                    Buy
                  </Badge>
                )}
              </div>
            </CardContent>
          </Link>
        </Card>
      ))}
    </div>
  );
}
