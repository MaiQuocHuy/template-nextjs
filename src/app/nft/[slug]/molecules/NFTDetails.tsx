/**
 * NFT Details Client Component
 * Client Component that handles buy functionality with wallet integration
 * Fetches NFT data from blockchain using Wagmi hooks
 * Built with Next.js 15, shadcn/ui, and Tailwind CSS
 */

"use client";

import { NFTImageCard } from "@/components/molecules/NFTImageCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  AlertCircle,
  Clock,
  TrendingUp,
  Sparkles,
  ShoppingCart,
  Eye,
} from "lucide-react";
import Link from "next/link";
import { useNFTDetails } from "@/hooks/useNFTDetails";
import { AddressText } from "@/components/atoms/AddressText";
import { useItemListing } from "@/hooks";
import { useAccount, useWriteContract } from "wagmi";
import { marketplaceContract } from "@/lib/contracts/contract";

export function NFTDetails({
  tokenId,
  collectionAddress,
}: {
  tokenId: string;
  collectionAddress: string;
}) {
  const { address } = useAccount();
  // Fetch NFT details from blockchain
  const nftDetails = useNFTDetails({
    collectionAddress: collectionAddress as `0x${string}`,
    tokenId,
  });

  const {
    data: itemListings,
    isLoading: isLoadingListings,
    error: listingsError,
  } = useItemListing(collectionAddress as `0x${string}`, tokenId);

  const { writeContractAsync } = useWriteContract();

  // Buy handler - runs on client side
  const handleBuy = async () => {
    console.log("Buying NFT:", tokenId);
    // Simulate transaction
    console.log("Transaction submitted for NFT:", itemListings);
    // In production, call smart contract here
    try {
      if (address != itemListings?.seller) {
        await writeContractAsync({
          ...marketplaceContract,
          functionName: "buyItem",
          args: [itemListings?.listingId as `0x${string}`],
          value: itemListings?.price,
        });
      }
    } catch (error) {
      console.error("Error buying NFT:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 sm:px-6 py-6 md:py-10 lg:px-12">
        {/* Header with Back Button */}
        <div className="mb-8 flex items-center justify-between">
          <Link href="/marketplace">
            <Button
              variant="outline"
              className="group transition-all hover:scale-105 hover:shadow-md"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Marketplace
            </Button>
          </Link>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1.5">
              <Eye className="h-3.5 w-3.5" />
              <span className="text-xs">Views: 1.2k</span>
            </Badge>
          </div>
        </div>

        {/* Loading State */}
        {nftDetails.isLoading && (
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <Skeleton className="h-[600px] w-full rounded-2xl" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-16 w-3/4" />
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="h-64 w-full rounded-xl" />
              <Skeleton className="h-48 w-full rounded-xl" />
            </div>
          </div>
        )}

        {/* Error State */}
        {nftDetails.error && !nftDetails.isLoading && (
          <Alert variant="destructive" className="shadow-lg">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle className="text-lg font-semibold">
              Error Loading NFT
            </AlertTitle>
            <AlertDescription className="mt-2">
              {nftDetails.error.message}
            </AlertDescription>
          </Alert>
        )}

        {/* Success State */}
        {!nftDetails.isLoading && !nftDetails.error && (
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Left Column - NFT Image (takes 2 columns on large screens) */}
            <div className="space-y-6 lg:col-span-2">
              <NFTImageCard
                image={nftDetails.imageUrl}
                title={nftDetails.metadata?.name || `NFT #${tokenId}`}
                listed={!!itemListings}
                onLike={() => console.log("Liked:", tokenId)}
                onShare={() => console.log("Shared:", tokenId)}
                onZoom={() => console.log("Zoom:", tokenId)}
                className="shadow-2xl ring-1 ring-gray-200 dark:ring-gray-800"
              />

              {/* Quick Stats Card - Desktop Only */}
              <Card className="hidden lg:block border-2 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-900/80 dark:to-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                    Quick Info
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Token ID
                    </span>
                    <Badge variant="secondary" className="font-mono">
                      #{tokenId}
                    </Badge>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Status
                    </span>
                    {itemListings ? (
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-500">
                        Listed
                      </Badge>
                    ) : (
                      <Badge variant="outline">Not Listed</Badge>
                    )}
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Royalty
                    </span>
                    <Badge variant="outline">
                      {nftDetails.royaltyPercentage}%
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - NFT Details (takes 3 columns on large screens) */}
            <div className="space-y-6 lg:col-span-3">
              {/* Title & Description */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                      {nftDetails.metadata?.name || `NFT #${tokenId}`}
                    </h1>
                    {itemListings && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>
                          Listed{" "}
                          {new Date(
                            Number(itemListings.blockTimestamp) * 1000
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-base text-muted-foreground leading-relaxed sm:text-lg">
                  {nftDetails.metadata?.description ||
                    "No description available for this NFT."}
                </p>
              </div>

              <Separator className="my-6" />

              {/* Tabs for organized content */}
              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:w-auto">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="listing">Listing</TabsTrigger>
                  <TabsTrigger value="attributes">Attributes</TabsTrigger>
                </TabsList>

                {/* Details Tab */}
                <TabsContent value="details" className="space-y-6 mt-6">
                  <Card className="border-2 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-blue-500" />
                        Ownership & Creator
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">
                          Current Owner
                        </p>
                        <div className="rounded-lg bg-muted/50 p-4">
                          <AddressText address={nftDetails.owner} showCopy />
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">
                          Original Creator
                        </p>
                        <div className="rounded-lg bg-muted/50 p-4">
                          <AddressText address={nftDetails.creator} showCopy />
                        </div>
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 p-4">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Creator Royalty
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Applied on secondary sales
                          </p>
                        </div>
                        <Badge className="text-lg font-bold bg-gradient-to-r from-purple-500 to-pink-500">
                          {nftDetails.royaltyPercentage}%
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Listing Tab */}
                <TabsContent value="listing" className="space-y-6 mt-6">
                  <Card className="border-2 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ShoppingCart className="h-5 w-5 text-green-500" />
                        Listing Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isLoadingListings ? (
                        <div className="flex items-center justify-center py-12">
                          <div className="text-center space-y-3">
                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto" />
                            <p className="text-sm text-muted-foreground">
                              Loading listing data...
                            </p>
                          </div>
                        </div>
                      ) : listingsError ? (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>
                            Failed to load listing: {listingsError.message}
                          </AlertDescription>
                        </Alert>
                      ) : itemListings ? (
                        <div className="space-y-5">
                          {/* Price Display */}
                          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 p-6 text-center">
                            <p className="text-sm font-medium text-muted-foreground mb-2">
                              Current Price
                            </p>
                            <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                              {(Number(itemListings.price) / 1e18).toFixed(4)}{" "}
                              ETH
                            </p>
                          </div>

                          <Separator />

                          {/* Seller Info */}
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">
                              Seller Address
                            </p>
                            <div className="rounded-lg bg-muted/50 p-4">
                              <AddressText
                                address={itemListings.seller}
                                showCopy
                              />
                            </div>
                          </div>

                          <Separator />

                          {/* Payment Token */}
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">
                              Payment Token
                            </p>
                            <div className="rounded-lg bg-muted/50 p-4">
                              <AddressText
                                address={itemListings.paymentToken}
                                showCopy
                              />
                            </div>
                          </div>

                          <Separator />

                          {/* Listing Metadata */}
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">
                                Listed Date
                              </p>
                              <p className="text-sm font-mono rounded-lg bg-muted/50 p-3">
                                {new Date(
                                  Number(itemListings.blockTimestamp) * 1000
                                ).toLocaleString()}
                              </p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">
                                Listing ID
                              </p>
                              <p className="text-xs font-mono rounded-lg bg-muted/50 p-3 break-all">
                                {itemListings.listingId.slice(0, 20)}...
                              </p>
                            </div>
                          </div>

                          {/* Buy Button */}
                          <div className="pt-4">
                            <Button
                              size="lg"
                              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300"
                              onClick={handleBuy}
                            >
                              <ShoppingCart className="mr-2 h-5 w-5" />
                              Buy Now for{" "}
                              {(Number(itemListings.price) / 1e18).toFixed(
                                4
                              )}{" "}
                              ETH
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="py-12 text-center">
                          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                            <ShoppingCart className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <p className="text-lg font-medium">Not Listed</p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            This NFT is not currently available for purchase.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Attributes Tab */}
                <TabsContent value="attributes" className="space-y-6 mt-6">
                  <Card className="border-2 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-amber-500" />
                        NFT Attributes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {nftDetails.metadata?.attributes &&
                      nftDetails.metadata.attributes.length > 0 ? (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {nftDetails.metadata.attributes.map((attr, index) => (
                            <div
                              key={index}
                              className="group relative overflow-hidden rounded-xl border-2 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 p-5 text-center transition-all hover:shadow-lg hover:scale-105"
                            >
                              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
                              <p className="relative text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                {attr.trait_type}
                              </p>
                              <p className="relative text-lg font-bold">
                                {attr.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-12 text-center">
                          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                            <Sparkles className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <p className="text-lg font-medium">
                            No Attributes Available
                          </p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            This NFT doesn&apos;t have any metadata attributes.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Mobile Quick Stats */}
              <Card className="lg:hidden border-2 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-900/80 dark:to-gray-800/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Token ID
                      </p>
                      <Badge variant="secondary" className="font-mono">
                        #{tokenId}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Status
                      </p>
                      {itemListings ? (
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-500">
                          Listed
                        </Badge>
                      ) : (
                        <Badge variant="outline">Not Listed</Badge>
                      )}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Owner
                      </p>
                      <AddressText address={nftDetails.owner} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Royalty
                      </p>
                      <Badge variant="outline">
                        {nftDetails.royaltyPercentage}%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
