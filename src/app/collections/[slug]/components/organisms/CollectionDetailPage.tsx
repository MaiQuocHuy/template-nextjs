"use client";

import { use } from "react";
import { useCollectionDetail } from "@/hooks/useCollectionDetail";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  CheckCircle2,
  Users,
  Image as ImageIcon,
  ExternalLink,
  Copy,
  Layers,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";

interface CollectionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function CollectionDetailPage({ params }: CollectionDetailPageProps) {
  const { slug } = use(params);
  const {
    collectionData,
    collectionStats,
    collectionAddress,
    isLoading,
    error,
  } = useCollectionDetail(slug);

  const { data: metadata } = useCollectionMetadata(
    collectionData?.avatarCollection || ""
  );

  const [copiedAddress, setCopiedAddress] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Banner Skeleton */}
        <Skeleton className="h-64 w-full" />

        <div className="container mx-auto px-4 py-8 max-w-7xl space-y-6">
          {/* Header Skeleton */}
          <div className="flex items-start gap-6">
            <Skeleton className="h-32 w-32 rounded-2xl" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-4 w-full max-w-2xl" />
              <div className="flex gap-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
              </div>
            </div>
          </div>

          {/* Stats Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-20 mb-2" />
                  <Skeleton className="h-8 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Collection</AlertTitle>
          <AlertDescription>
            {error instanceof Error
              ? error.message
              : "Failed to load collection. Please try again."}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!collectionData) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Collection Not Found</AlertTitle>
          <AlertDescription>
            The collection "{slug}" could not be found.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Banner */}
      <div className="relative h-64 w-full bg-gradient-to-br from-primary/20 to-purple-500/20 overflow-hidden">
        {metadata?.imageUrl && (
          <Image
            src={metadata.imageUrl}
            alt={collectionData.name}
            fill
            className="object-cover opacity-40"
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-10 max-w-7xl">
        {/* Collection Header */}
        <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
          {/* Avatar */}
          <Avatar className="h-32 w-32 border-4 border-background shadow-2xl">
            {metadata?.imageUrl ? (
              <AvatarImage src={metadata.imageUrl} alt={collectionData.name} />
            ) : null}
            <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary/20 to-purple-500/20">
              {collectionData.name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          {/* Info */}
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold tracking-tight">
                  {collectionData.name}
                </h1>
                {collectionStats && (
                  <Badge variant="secondary" className="text-sm">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    On Chain
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground text-lg">
                {collectionData.symbol}
              </p>
            </div>

            {collectionStats?.description && (
              <p className="text-base text-foreground/90 max-w-3xl">
                {collectionStats.description}
              </p>
            )}

            {/* Categories */}
            {metadata?.categories && metadata.categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {metadata.categories.map((category, index) => (
                  <Badge key={index} variant="outline">
                    {category}
                  </Badge>
                ))}
              </div>
            )}

            {/* External Links */}
            <div className="flex gap-2">
              {collectionStats?.externalUrl && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={collectionStats.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Website
                  </a>
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(collectionAddress || "")}
              >
                <Copy className="h-4 w-4 mr-2" />
                {copiedAddress ? "Copied!" : "Copy Address"}
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        {collectionStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Layers className="h-5 w-5 text-primary" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Total Supply
                  </p>
                </div>
                <p className="text-2xl font-bold">
                  {collectionStats.totalSupply.toString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <ImageIcon className="h-5 w-5 text-green-500" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Minted
                  </p>
                </div>
                <p className="text-2xl font-bold">
                  {collectionStats.totalMinted.toString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Layers className="h-5 w-5 text-blue-500" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Max Supply
                  </p>
                </div>
                <p className="text-2xl font-bold">
                  {collectionStats.maxSupply.toString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Creator
                  </p>
                </div>
                <p className="text-sm font-mono font-bold truncate">
                  {collectionStats.creator.slice(0, 6)}...
                  {collectionStats.creator.slice(-4)}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tabs Content */}
        <Tabs defaultValue="items" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="items">Items</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>

          <TabsContent value="items">
            <Card>
              <CardHeader>
                <CardTitle>Collection Items</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-12">
                  NFT items will be displayed here. Implement your NFT grid
                  component.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-12">
                  Collection activity will be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Contract Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Contract Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      Contract Address
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded block break-all">
                      {collectionAddress}
                    </code>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      Creator Address
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded block break-all">
                      {collectionData.creator}
                    </code>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      Block Number
                    </p>
                    <p className="text-sm">{collectionData.blockNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      Transaction Hash
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded block break-all">
                      {collectionData.transactionHash}
                    </code>
                  </div>
                </CardContent>
              </Card>

              {/* IPFS Info */}
              {collectionStats && (
                <Card>
                  <CardHeader>
                    <CardTitle>IPFS Metadata</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        Avatar Collection CID
                      </p>
                      <code className="text-xs bg-muted px-2 py-1 rounded block break-all">
                        {collectionStats.avatarCollection}
                      </code>
                    </div>
                    {metadata?.imageUrl && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">
                          Image URL
                        </p>
                        <code className="text-xs bg-muted px-2 py-1 rounded block break-all">
                          {metadata.imageUrl}
                        </code>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
