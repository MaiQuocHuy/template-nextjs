/**
 * NFTCard Component
 * Displays individual NFT with image, title, price, and creator information
 * Features hover animations and responsive design
 */

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { NFTItem } from "@/lib/mockData";
import Link from "next/link";

interface NFTCardProps extends NFTItem {
  className?: string;
  address?: string;
}

export function NFTCard({
  title,
  image,
  price,
  creator,
  className = "",
  address,
}: NFTCardProps) {
  return (
    <Link href={`nft/${address}`}>
      <Card
        className={`group cursor-pointer overflow-hidden border-0 bg-card shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl ${className}`}
      >
        <CardContent className="p-0">
          {/* NFT Image */}
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10" />

            {/* Quick action badge (appears on hover) */}
            <div className="absolute right-3 top-3 translate-x-20 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              <Badge
                variant="secondary"
                className="bg-white/90 text-xs backdrop-blur-sm dark:bg-black/90"
              >
                View Details
              </Badge>
            </div>
          </div>

          {/* NFT Info */}
          <div className="p-4">
            <h3 className="mb-2 truncate text-lg font-semibold transition-colors group-hover:text-primary">
              {title}
            </h3>

            {/* Price */}
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Current Price</p>
                <p className="text-lg font-bold text-primary">{price}</p>
              </div>
            </div>

            {/* Creator Info */}
            <div className="flex items-center gap-2 border-t pt-3">
              <Avatar className="h-8 w-8 ring-2 ring-primary/10">
                <AvatarImage src={creator.avatar} alt={creator.name} />
                <AvatarFallback>{creator.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs text-muted-foreground">Creator</p>
                <p className="truncate text-sm font-medium">{creator.name}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
