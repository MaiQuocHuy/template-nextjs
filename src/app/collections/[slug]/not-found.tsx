/**
 * Not Found page for Collection Detail
 */

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FolderOpen, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
            <FolderOpen className="h-16 w-16 text-gray-400" />
          </div>

          <h1 className="text-3xl font-bold mb-3">Collection Not Found</h1>

          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
            The collection you're looking for doesn't exist or you don't have
            permission to view it.
          </p>

          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link href="/profile/collections" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Collections
              </Link>
            </Button>

            <Button asChild>
              <Link href="/marketplace">Browse Marketplace</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
