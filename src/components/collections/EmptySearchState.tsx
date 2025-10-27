/**
 * Empty Search State Component
 * Friendly UI shown when no NFTs match the search query
 */

"use client";

import * as React from "react";
import { SearchX, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCollectionSearchStore } from "@/stores/collection-search-store";

interface EmptySearchStateProps {
  searchTerm: string;
}

export function EmptySearchState({ searchTerm }: EmptySearchStateProps) {
  const { resetSearch } = useCollectionSearchStore();

  return (
    <div className="flex items-center justify-center py-16">
      <Card className="max-w-md w-full border-dashed">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Icon */}
            <div className="rounded-full bg-muted p-6 animate-in zoom-in duration-300">
              <SearchX className="h-12 w-12 text-muted-foreground" />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">No NFTs Found</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                No NFTs match your search for{" "}
                <span className="font-semibold text-foreground">
                  "{searchTerm}"
                </span>
              </p>
              <p className="text-muted-foreground text-xs">
                Try searching by name, token ID, rarity, or owner
              </p>
            </div>

            {/* Clear Button */}
            <Button
              onClick={resetSearch}
              variant="outline"
              className="gap-2 mt-4"
            >
              <Package className="h-4 w-4" />
              Show All NFTs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
