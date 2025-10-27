/**
 * Profile Page Loading State
 * Displays skeleton placeholders while profile data is being fetched
 * Route: /profile/loading.tsx
 */

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function ProfileLoading() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Page Header Skeleton */}
      <div className="mb-8 animate-pulse">
        <Skeleton className="h-10 w-48 mb-2" />
        <Skeleton className="h-5 w-96" />
      </div>

      {/* Profile Card Skeleton */}
      <Card className="shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar Skeleton */}
            <Skeleton className="h-24 w-24 sm:h-28 sm:w-28 rounded-full" />

            {/* User Info Skeleton */}
            <div className="flex-1 text-center sm:text-left space-y-3 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <Skeleton className="h-9 w-48 mx-auto sm:mx-0" />
                <Skeleton className="h-6 w-20 mx-auto sm:mx-0" />
              </div>
              <Skeleton className="h-5 w-full max-w-2xl mx-auto sm:mx-0" />
              <Skeleton className="h-5 w-3/4 mx-auto sm:mx-0" />

              {/* Action Buttons Skeleton */}
              <div className="flex flex-wrap gap-2 mt-4 justify-center sm:justify-start">
                <Skeleton className="h-9 w-32" />
                <Skeleton className="h-9 w-28" />
              </div>
            </div>
          </div>
        </CardHeader>

        <Separator className="my-4" />

        <CardContent className="space-y-6">
          {/* Profile Details Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Skeleton */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
              <Skeleton className="h-5 w-5 mt-0.5" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>

            {/* User ID Skeleton */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
              <Skeleton className="h-5 w-5 mt-0.5" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>

            {/* Joined Date Skeleton */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 md:col-span-2">
              <Skeleton className="h-5 w-5 mt-0.5" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Quick Links Skeleton */}
          <div>
            <Skeleton className="h-6 w-32 mb-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info Card Skeleton */}
      <Card className="mt-6">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Skeleton className="h-5 w-5 mt-0.5" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
