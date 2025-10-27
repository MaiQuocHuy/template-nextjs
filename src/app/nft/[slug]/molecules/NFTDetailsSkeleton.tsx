import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const NFTDetailsSkeleton = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8 md:px-12">
        {/* Back button skeleton */}
        <Skeleton className="mb-8 h-10 w-32" />

        {/* 2-column layout */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left column - Image */}
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
          </div>

          {/* Right column - Details */}
          <div className="space-y-6">
            <div className="space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
            </div>

            <Card>
              <CardContent className="space-y-4 p-6">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3 p-6">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 p-6">
                <Skeleton className="h-24 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTDetailsSkeleton;
