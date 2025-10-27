/**
 * Collection Skeleton Loading Component
 * Beautiful loading placeholder with animations
 */

"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export function CollectionSkeleton() {
  return (
    <div className="min-h-screen">
      {/* Hero Skeleton */}
      <div className="relative w-full">
        <Skeleton className="w-full h-[400px] md:h-[500px]" />

        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 md:px-6 pb-12">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
              {/* Avatar Skeleton */}
              <Skeleton className="h-28 w-28 md:h-36 md:w-36 rounded-2xl" />

              {/* Info Skeleton */}
              <div className="flex-1 space-y-4">
                <Skeleton className="h-12 w-64 md:w-96" />
                <div className="flex gap-4">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-32" />
                </div>
                <Skeleton className="h-4 w-full max-w-2xl" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                </div>
              </div>

              {/* Action Buttons Skeleton */}
              <div className="flex gap-3">
                <Skeleton className="h-10 w-10" />
                <Skeleton className="h-10 w-10" />
                <Skeleton className="h-10 w-10" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section Skeleton */}
      <section className="bg-gradient-to-b from-background via-background to-muted/20 py-12">
        <div className="container mx-auto px-4 -mt-16 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <Card
                key={i}
                className="p-6 space-y-4 bg-card/50 backdrop-blur-xl"
              >
                <Skeleton className="h-12 w-12 rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-32" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section Skeleton */}
      <section className="bg-gradient-to-b from-muted/20 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="space-y-6">
            <Skeleton className="h-12 w-full max-w-md" />
            <Card className="p-8 bg-card/50 backdrop-blur-sm">
              <div className="space-y-4">
                <Skeleton className="h-24 w-24 mx-auto rounded-full" />
                <Skeleton className="h-6 w-48 mx-auto" />
                <Skeleton className="h-4 w-64 mx-auto" />
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
