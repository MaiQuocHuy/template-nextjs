/**
 * NFTImageCard Molecule Component
 * Displays NFT image with placeholder and loading states
 */

"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImageOff, Heart, Share2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NFTImageCardProps {
  image: string;
  title: string;
  listed?: boolean;
  onLike?: () => void;
  onShare?: () => void;
  onZoom?: () => void;
  className?: string;
}

export function NFTImageCard({
  image,
  title,
  listed = false,
  onLike,
  onShare,
  onZoom,
  className = "",
}: NFTImageCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike?.();
  };

  return (
    <Card className={`group relative overflow-hidden border-2 ${className}`}>
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
        {!imageError ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <ImageOff className="mx-auto h-16 w-16 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500">Image not available</p>
            </div>
          </div>
        )}

        {/* Overlay Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {onLike && (
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white dark:bg-black/90 dark:hover:bg-black"
              onClick={handleLike}
            >
              <Heart
                className={`h-5 w-5 ${
                  isLiked ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>
          )}
          {onShare && (
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white dark:bg-black/90 dark:hover:bg-black"
              onClick={onShare}
            >
              <Share2 className="h-5 w-5" />
            </Button>
          )}
          {onZoom && (
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white dark:bg-black/90 dark:hover:bg-black"
              onClick={onZoom}
            >
              <Maximize2 className="h-5 w-5" />
            </Button>
          )}
        </div>

        {/* Listed Badge */}
        {listed && (
          <div className="absolute left-3 top-3">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
                Listed for Sale
              </div>
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}
