/**
 * NFTCard Component
 * Displays individual NFT with image, title, creator, and listing status
 */

"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShoppingBag } from "lucide-react";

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

interface NFTCardProps {
  nft: NFTItem;
}

export function NFTCard({ nft }: NFTCardProps) {
  return (
    <Link href={`/nft/${nft.id}`}>
      <Card className="group overflow-hidden border-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-primary/50">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
          <Image
            src={nft.image}
            alt={nft.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Listed Badge */}
          {nft.listed && (
            <div className="absolute right-3 top-3">
              <Badge className="gap-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
                <ShoppingBag className="h-3 w-3" />
                Listed
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="p-4 space-y-3">
          {/* Title and Collection */}
          <div>
            <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {nft.title}
            </h3>
            {nft.collection && (
              <p className="text-sm text-muted-foreground line-clamp-1">
                {nft.collection}
              </p>
            )}
          </div>

          {/* Creator Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6 border-2 border-background">
                <AvatarImage src={nft.creator.avatar} alt={nft.creator.name} />
                <AvatarFallback>{nft.creator.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground line-clamp-1">
                {nft.creator.name}
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-muted-foreground">Price</span>
            <span className="font-bold text-primary">{nft.price}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
