/**
 * Collection Stats Component
 * Displays key statistics: items, owners, volume, floor price
 */

"use client";

import * as React from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Users, Package, DollarSign } from "lucide-react";
import type { CollectionDetail } from "@/app/api/profile/collections/[id]/route";

interface CollectionStatsProps {
  stats: CollectionDetail["stats"];
}

export function CollectionStats({ stats }: CollectionStatsProps) {
  const statItems = [
    {
      icon: Package,
      label: "Items",
      value: stats.totalItems.toLocaleString(),
      color: "text-blue-500",
    },
    {
      icon: Users,
      label: "Owners",
      value: stats.owners.toLocaleString(),
      color: "text-green-500",
    },
    {
      icon: TrendingUp,
      label: "Total Volume",
      value: `${stats.volume.toFixed(2)} ETH`,
      color: "text-purple-500",
    },
    {
      icon: DollarSign,
      label: "Floor Price",
      value: `${stats.floorPrice.toFixed(2)} ETH`,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statItems.map((stat) => (
        <Card
          key={stat.label}
          className="p-4 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800 ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {stat.label}
              </p>
              <p className="text-lg font-bold">{stat.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
