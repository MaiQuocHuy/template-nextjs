/**
 * CollectionCard Component
 * Card for displaying collection search results
 */

"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Image as ImageIcon } from "lucide-react";
import type { CollectionResult } from "@/lib/types/search";

interface CollectionCardProps {
  collection: CollectionResult;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Link href={`/collection/${collection.id}`} className="block group">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/50 hover:border-primary/50">
        {/* Cover Image */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          <Image
            src={collection.coverImage}
            alt={collection.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Card Content */}
        <CardContent className="p-4 space-y-3">
          {/* Collection Name & Verified Badge */}
          <div className="flex items-start gap-2">
            <h3 className="font-semibold text-lg line-clamp-1 flex-1 group-hover:text-primary transition-colors">
              {collection.name}
            </h3>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {collection.description}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Floor Price</p>
              <p className="font-semibold text-sm">
                {collection.floorPrice} ETH
              </p>
            </div>

            <div className="space-y-1 text-right">
              <p className="text-xs text-muted-foreground">Items</p>
              <p className="font-semibold text-sm flex items-center gap-1">
                <ImageIcon className="h-3 w-3" />
                {collection.itemCount.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Category Badge */}
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {collection.category}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
