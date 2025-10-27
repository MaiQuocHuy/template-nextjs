/**
 * Collection Activity Component
 * Displays recent activity for the collection
 */

"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Tag, ShoppingBag, ArrowRightLeft } from "lucide-react";
import type { ActivityItem } from "@/app/api/profile/collections/[id]/route";

// Simple time ago formatter
const timeAgo = (date: string) => {
  const seconds = Math.floor(
    (new Date().getTime() - new Date(date).getTime()) / 1000,
  );
  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count !== 1 ? "s" : ""} ago`;
    }
  }
  return "just now";
};

interface CollectionActivityProps {
  activities: ActivityItem[];
}

const activityIcons = {
  minted: Sparkles,
  listed: Tag,
  sold: ShoppingBag,
  transferred: ArrowRightLeft,
};

const activityColors = {
  minted: "text-blue-500 bg-blue-500/10",
  listed: "text-green-500 bg-green-500/10",
  sold: "text-purple-500 bg-purple-500/10",
  transferred: "text-orange-500 bg-orange-500/10",
};

export function CollectionActivity({ activities }: CollectionActivityProps) {
  if (activities.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-500">
        <div className="text-center">
          <p className="text-lg font-semibold">No activity yet</p>
          <p className="text-sm">
            Activity will appear here when items are traded
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const Icon = activityIcons[activity.type];
        const colorClass = activityColors[activity.type];

        return (
          <Card key={activity.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 rounded-full ${colorClass}`}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <p className="font-semibold text-lg">
                        {activity.nftName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {activity.type === "minted" && "Minted"}
                        {activity.type === "listed" && "Listed for sale"}
                        {activity.type === "sold" && "Sold"}
                        {activity.type === "transferred" && "Transferred"}
                      </p>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {activity.type}
                    </Badge>
                  </div>

                  {/* From/To */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {activity.from && (
                      <div className="flex items-center gap-2">
                        <span>From:</span>
                        <span className="font-medium">{activity.from}</span>
                      </div>
                    )}
                    {activity.to && (
                      <div className="flex items-center gap-2">
                        <span>To:</span>
                        <span className="font-medium">{activity.to}</span>
                      </div>
                    )}
                  </div>

                  {/* Price & Time */}
                  <div className="flex items-center justify-between">
                    {activity.price && (
                      <div className="font-bold text-lg">
                        {activity.price} {activity.currency}
                      </div>
                    )}
                    <p className="text-sm text-gray-500">
                      {timeAgo(activity.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
