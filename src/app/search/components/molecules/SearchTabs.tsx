/**
 * SearchTabs Component
 * Tabs for switching between NFTs, Collections, and Users search
 */

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Image, FolderOpen, Users } from "lucide-react";
import type { SearchType } from "@/lib/types/search";
import { Tabs, TabsList, TabsTrigger } from "../../../../components/ui/tabs";

interface SearchTabsProps {
  defaultType?: SearchType;
  resultCounts?: {
    nft: number;
    collection: number;
    user: number;
  };
}

export function SearchTabs({
  defaultType = "nft",
  resultCounts,
}: SearchTabsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("type", value);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <Tabs
      value={defaultType}
      onValueChange={handleTabChange}
      className="w-full"
    >
      <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 h-12">
        <TabsTrigger value="nft" className="flex items-center gap-2">
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image className="h-4 w-4" aria-hidden="true" />
          <span>NFTs</span>
          {resultCounts && resultCounts.nft > 0 && (
            <span className="ml-1 text-xs text-muted-foreground">
              ({resultCounts.nft})
            </span>
          )}
        </TabsTrigger>

        <TabsTrigger value="collection" className="flex items-center gap-2">
          <FolderOpen className="h-4 w-4" />
          <span>Collections</span>
          {resultCounts && resultCounts.collection > 0 && (
            <span className="ml-1 text-xs text-muted-foreground">
              ({resultCounts.collection})
            </span>
          )}
        </TabsTrigger>

        <TabsTrigger value="user" className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          <span>Users</span>
          {resultCounts && resultCounts.user > 0 && (
            <span className="ml-1 text-xs text-muted-foreground">
              ({resultCounts.user})
            </span>
          )}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
