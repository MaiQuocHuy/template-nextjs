/**
 * NFTDetailView Organism Component
 * Complete NFT details section with buy functionality
 */

"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PriceTag } from "@/components/atoms/PriceTag";
import { NFTMetaInfo } from "@/components/molecules/NFTMetaInfo";
import {
  NFTAttributes,
  NFTAttribute,
} from "@/components/molecules/NFTAttributes";
import { ShoppingCart, Heart, Share2, Flag, Clock } from "lucide-react";
import { toast } from "sonner";

export interface NFTDetail {
  id: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  isListed: boolean;
  owner: {
    address: string;
    name?: string;
    avatar?: string;
  };
  creator: {
    name: string;
    avatar: string;
  };
  collection: {
    name: string;
    floorPrice?: string;
  };
  tokenId: string;
  contractAddress: string;
  attributes: NFTAttribute[];
  listingExpiry?: string; // ISO date string
}

interface NFTDetailViewProps {
  nft: NFTDetail;
  onBuy: () => Promise<void>;
  onLike?: () => void;
  isLiked?: boolean;
  className?: string;
}

export function NFTDetailView({
  nft,
  onBuy,
  onLike,
  isLiked = false,
  className = "",
}: NFTDetailViewProps) {
  const { address, isConnected } = useAccount();
  const [isBuying, setIsBuying] = useState(false);
  const [liked, setLiked] = useState(isLiked);

  const isOwner = address?.toLowerCase() === nft.owner.address.toLowerCase();

  const handleBuyClick = async () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (isOwner) {
      toast.info("You already own this NFT");
      return;
    }

    setIsBuying(true);
    try {
      await onBuy();
      toast.success("NFT purchased successfully!");
    } catch (error) {
      console.error("Buy error:", error);
      toast.error("Failed to purchase NFT");
    } finally {
      setIsBuying(false);
    }
  };

  const handleLikeClick = () => {
    setLiked(!liked);
    onLike?.();
    toast.success(liked ? "Removed from favorites" : "Added to favorites");
  };

  const handleShareClick = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard");
  };

  const handleReportClick = () => {
    toast.info("Report functionality coming soon");
  };

  // Calculate time remaining if listing has expiry
  const getTimeRemaining = () => {
    if (!nft.listingExpiry) return null;
    const expiry = new Date(nft.listingExpiry);
    const now = new Date();
    const diff = expiry.getTime() - now.getTime();
    if (diff <= 0) return "Expired";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  const timeRemaining = getTimeRemaining();

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Title & Actions */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-4xl">
              {nft.title}
            </h1>
            {nft.isListed && timeRemaining && (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="h-4 w-4" />
                <span>Sale ends in {timeRemaining}</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleLikeClick}
              className="rounded-full"
            >
              <Heart
                className={`h-5 w-5 ${
                  liked ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleShareClick}
              className="rounded-full"
            >
              <Share2 className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleReportClick}
              className="rounded-full"
            >
              <Flag className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-2">
          {nft.isListed ? (
            <Badge className="bg-gradient-to-r from-green-600 to-emerald-600">
              Listed for Sale
            </Badge>
          ) : (
            <Badge variant="secondary">Not Listed</Badge>
          )}
          {isOwner && (
            <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600">
              You Own This
            </Badge>
          )}
        </div>
      </div>

      {/* Price Card */}
      {nft.isListed && (
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
          <CardHeader>
            <CardDescription className="text-sm">Current Price</CardDescription>
            <CardTitle>
              <PriceTag
                price={nft.price}
                currency={nft.currency}
                size="lg"
                variant="gradient"
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {!isOwner && (
              <Button
                className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-6 text-lg font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-lg"
                onClick={handleBuyClick}
                disabled={isBuying || !nft.isListed}
              >
                {isBuying ? (
                  "Processing..."
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Buy Now
                  </>
                )}
              </Button>
            )}
            {isOwner && (
              <Button className="w-full" variant="outline" disabled>
                You Own This NFT
              </Button>
            )}
            <p className="text-center text-xs text-gray-500 dark:text-gray-400">
              {nft.isListed
                ? "Complete purchase with your connected wallet"
                : "This item is not currently for sale"}
            </p>
          </CardContent>
        </Card>
      )}

      <Separator />

      {/* Description */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-lg">Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {nft.description}
          </p>
        </CardContent>
      </Card>

      {/* Meta Info */}
      <NFTMetaInfo
        owner={nft.owner}
        creator={nft.creator}
        collection={nft.collection}
        tokenId={nft.tokenId}
      />

      {/* Attributes */}
      {nft.attributes && nft.attributes.length > 0 && (
        <NFTAttributes attributes={nft.attributes} />
      )}

      {/* Contract Details */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-lg">Contract Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Contract Address
            </p>
            <code className="mt-1 block rounded bg-gray-100 px-3 py-2 font-mono text-sm dark:bg-gray-800">
              {nft.contractAddress}
            </code>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Token Standard
            </p>
            <Badge variant="secondary" className="mt-1">
              ERC-721
            </Badge>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Blockchain
            </p>
            <Badge variant="secondary" className="mt-1">
              Ethereum
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
