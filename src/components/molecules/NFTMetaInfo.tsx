/**
 * NFTMetaInfo Molecule Component
 * Displays NFT metadata (owner, creator, collection info)
 */

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AddressText } from "@/components/atoms/AddressText";
import { User, Tag } from "lucide-react";

interface NFTMetaInfoProps {
  owner: {
    address: string;
    name?: string;
    avatar?: string;
  };
  creator: {
    name: string;
    avatar: string;
  };
  collection?: {
    name: string;
    floorPrice?: string;
  };
  tokenId?: string;
  className?: string;
}

export function NFTMetaInfo({
  owner,
  creator,
  collection,
  tokenId,
  className = "",
}: NFTMetaInfoProps) {
  return (
    <Card className={`border-2 ${className}`}>
      <CardContent className="space-y-4 p-6">
        {/* Owner Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-primary/20">
              <AvatarImage src={owner.avatar} alt={owner.name || "Owner"} />
              <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                <User className="h-6 w-6" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Owned by
              </p>
              {owner.name ? (
                <p className="font-semibold text-gray-900 dark:text-white">
                  {owner.name}
                </p>
              ) : (
                <AddressText
                  address={owner.address}
                  variant="badge"
                  showCopy
                  showLink={false}
                />
              )}
            </div>
          </div>
        </div>

        {/* Creator Info */}
        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-primary/20">
              <AvatarImage src={creator.avatar} alt={creator.name} />
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                {creator.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Creator
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {creator.name}
              </p>
            </div>
          </div>
        </div>

        {/* Collection Info */}
        {collection && (
          <div className="rounded-lg border bg-gradient-to-br from-gray-50 to-gray-100 p-4 dark:from-gray-800/50 dark:to-gray-900/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Collection
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {collection.name}
                  </p>
                </div>
              </div>
              {collection.floorPrice && (
                <div className="text-right">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Floor
                  </p>
                  <Badge variant="secondary" className="font-semibold">
                    {collection.floorPrice} ETH
                  </Badge>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Token ID */}
        {tokenId && (
          <div className="border-t pt-4">
            <p className="text-xs text-gray-500 dark:text-gray-400">Token ID</p>
            <code className="mt-1 block rounded bg-gray-100 px-2 py-1 font-mono text-sm dark:bg-gray-800">
              #{tokenId}
            </code>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
