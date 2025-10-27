/**
 * Collection Header Component
 * Displays banner image, title, description, creator info, and verified badge
 */

"use client";

import * as React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle2 } from "lucide-react";
import type { CollectionDetail } from "@/app/api/profile/collections/[id]/route";

interface CollectionHeaderProps {
  collection: CollectionDetail;
}

export function CollectionHeader({ collection }: CollectionHeaderProps) {
  return (
    <div className="relative w-full">
      {/* Banner Image */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-gradient-to-r from-primary/20 to-purple-500/20">
        <Image
          src={collection.bannerUrl}
          alt={collection.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Collection Name & Verified Badge */}
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
              {collection.name}
            </h1>
            {collection.verified && (
              <CheckCircle2 className="h-8 w-8 text-blue-500 drop-shadow-lg" />
            )}
          </div>

          {/* Creator Info */}
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="h-10 w-10 border-2 border-white">
              <AvatarImage
                src={collection.creator.avatarUrl}
                alt={collection.creator.name}
              />
              <AvatarFallback>
                {collection.creator.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-300">Created by</p>
              <p className="text-white font-semibold">
                {collection.creator.name}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-200 text-sm md:text-base max-w-3xl mb-4 line-clamp-2">
            {collection.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white">
              {collection.category}
            </Badge>
            {collection.trending && (
              <Badge
                variant="secondary"
                className="bg-orange-500/80 text-white"
              >
                🔥 Trending
              </Badge>
            )}
            {collection.verified && (
              <Badge variant="secondary" className="bg-blue-500/80 text-white">
                ✓ Verified
              </Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
