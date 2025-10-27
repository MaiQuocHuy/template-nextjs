/**
 * CollectionCard Component
 * Displays trending NFT collection with banner, avatar, name, and item count
 * Features hover effects and glow animations
 */

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Collection } from "@/lib/types/shared";
import Link from "next/link";

interface CollectionCardProps extends Collection {
  className?: string;
  address?: string;
}

export function CollectionCard({
  name,
  image,
  itemsCount,
  floorPrice,
  className = "",
  address,
}: CollectionCardProps) {
  return (
    <Card
      className={`group min-w-[280px] cursor-pointer overflow-hidden border-0 bg-card shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 sm:min-w-[320px] ${className}`}
    >
      <CardContent className="p-0">
        {/* Collection Banner */}
        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-950 dark:via-purple-950 dark:to-pink-950">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 280px, 320px"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Floor price badge */}
          {floorPrice && (
            <div className="absolute right-3 top-3">
              <Badge
                variant="secondary"
                className="bg-white/90 font-semibold backdrop-blur-sm dark:bg-black/90"
              >
                Floor: {floorPrice}
              </Badge>
            </div>
          )}
        </div>

        {/* Collection Info */}
        <div className="relative p-4">
          {/* Avatar positioned over banner */}
          <div className="absolute -top-10 left-4">
            <Avatar className="h-16 w-16 border-4 border-background ring-2 ring-primary/20 transition-all duration-300 group-hover:ring-4 group-hover:ring-primary/40">
              <AvatarImage src={image} alt={name} />
              <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-lg font-bold text-white">
                {name[0]}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Collection details */}
          <div className="mt-8">
            <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-primary">
              {name}
            </h3>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Items</p>
                <p className="text-lg font-semibold">
                  {itemsCount.toLocaleString()}
                </p>
              </div>
              <Link href={`/collections/${address}`}>
                <div className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="rounded-full bg-background px-4 py-1">
                    <span className="text-xs font-semibold text-primary">
                      View Collection
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
