/**
 * UserCard Component
 * Card for displaying user search results
 */

"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Image as ImageIcon,
  FolderOpen,
  Users,
} from "lucide-react";
import type { UserResult } from "@/lib/types/search";

interface UserCardProps {
  user: UserResult;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Link href={`/profile/${user.address}`} className="block group">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative h-16 w-16 flex-shrink-0 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-colors">
              <Image
                src={
                  user.avatar ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.address}`
                }
                alt={user.displayName || user.username || "User"}
                fill
                className="object-cover"
              />
            </div>

            {/* User Info */}
            <div className="flex-1 min-w-0 space-y-2">
              {/* Name & Verified */}
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                  {user.displayName || user.username || "Unnamed User"}
                </h3>
                {user.verified && (
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                )}
              </div>

              {/* Username */}
              {user.username && user.displayName && (
                <p className="text-sm text-muted-foreground">
                  @{user.username}
                </p>
              )}

              {/* Bio */}
              {user.bio && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {user.bio}
                </p>
              )}

              {/* Stats */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-1.5 text-sm">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{user.nftCount}</span>
                  <span className="text-muted-foreground">NFTs</span>
                </div>

                <div className="flex items-center gap-1.5 text-sm">
                  <FolderOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{user.collectionCount}</span>
                  <span className="text-muted-foreground">
                    Collection{user.collectionCount !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* Joined Date */}
              <div className="flex items-center gap-2 pt-1">
                <Badge variant="outline" className="text-xs">
                  Joined{" "}
                  {new Date(user.joinedAt).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
