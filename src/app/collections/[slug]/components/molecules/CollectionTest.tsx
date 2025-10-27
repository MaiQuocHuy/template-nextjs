"use client";

import { useCollectionDetail } from "@/hooks/useCollectionDetail";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const CollectionTest = ({ slug }: { slug: string }) => {
  const {
    collectionData,
    collectionStats,
    collectionAddress,
    isLoading,
    error,
  } = useCollectionDetail(slug);

  console.log("Collection details from useCollectionDetail hook:", {
    collectionData,
    collectionStats,
    collectionAddress,
    isLoading,
    error,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading Collection Stats...</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error instanceof Error ? error.message : "Failed to load collection"}
        </AlertDescription>
      </Alert>
    );
  }

  if (!collectionData) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Not Found</AlertTitle>
        <AlertDescription>
          Collection with symbol "{slug}" not found
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-500" />
          Collection Stats Test
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Subgraph Data */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-muted-foreground">
            From Subgraph
          </h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="font-medium">Name:</span> {collectionData.name}
            </div>
            <div>
              <span className="font-medium">Symbol:</span>{" "}
              {collectionData.symbol}
            </div>
            <div className="col-span-2">
              <span className="font-medium">Address:</span>{" "}
              <code className="text-xs bg-muted px-1 py-0.5 rounded">
                {collectionAddress}
              </code>
            </div>
            <div>
              <span className="font-medium">Creator:</span>{" "}
              <code className="text-xs bg-muted px-1 py-0.5 rounded">
                {collectionData.creator}
              </code>
            </div>
          </div>
        </div>

        {/* Contract Data */}
        {collectionStats ? (
          <div className="space-y-2">
            <h3 className="font-semibold text-sm text-muted-foreground">
              From Smart Contract
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="font-medium">Total Supply:</span>{" "}
                {collectionStats.totalSupply.toString()}
              </div>
              <div>
                <span className="font-medium">Total Minted:</span>{" "}
                {collectionStats.totalMinted.toString()}
              </div>
              <div>
                <span className="font-medium">Max Supply:</span>{" "}
                {collectionStats.maxSupply.toString()}
              </div>
              <div className="col-span-2">
                <span className="font-medium">Description:</span>{" "}
                {collectionStats.description || "N/A"}
              </div>
              <div className="col-span-2">
                <span className="font-medium">Avatar Collection:</span>{" "}
                <code className="text-xs bg-muted px-1 py-0.5 rounded break-all">
                  {collectionStats.avatarCollection || "N/A"}
                </code>
              </div>
              <div className="col-span-2">
                <span className="font-medium">External URL:</span>{" "}
                {collectionStats.externalUrl || "N/A"}
              </div>
            </div>
          </div>
        ) : (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>No Contract Data</AlertTitle>
            <AlertDescription>
              Unable to fetch stats from smart contract
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default CollectionTest;
