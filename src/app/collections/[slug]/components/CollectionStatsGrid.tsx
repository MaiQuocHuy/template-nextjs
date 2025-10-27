/**
 * Collection Stats Grid
 * Beautiful modern stat cards with icons and animations
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Package,
  Layers,
  TrendingUp,
  Users,
  ExternalLink,
  Coins,
} from "lucide-react";

interface CollectionStatsGridProps {
  totalSupply: bigint;
  totalMinted: bigint;
  maxSupply: bigint;
  externalUrl: string;
}

export function CollectionStatsGrid({
  totalSupply,
  totalMinted,
  maxSupply,
  externalUrl,
}: CollectionStatsGridProps) {
  const stats = [
    {
      icon: Package,
      label: "Total Supply",
      value: totalSupply.toString(),
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Layers,
      label: "Minted",
      value: totalMinted.toString(),
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-950/30",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Coins,
      label: "Max Supply",
      value: maxSupply === BigInt(0) ? "Unlimited" : maxSupply.toString(),
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: TrendingUp,
      label: "Mint Progress",
      value: `${
        maxSupply > BigInt(0)
          ? ((Number(totalMinted) / Number(maxSupply)) * 100).toFixed(1)
          : "0"
      }%`,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-950/30",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            type: "spring",
            stiffness: 100,
          }}
        >
          <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-xl border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
            {/* Gradient Background Effect */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
            />

            <div className="relative p-6 space-y-4">
              {/* Icon */}
              <div
                className={`inline-flex p-3 rounded-xl ${stat.bgColor} ${stat.color} transition-transform duration-300 group-hover:scale-110`}
              >
                <stat.icon className="h-6 w-6" strokeWidth={2.5} />
              </div>

              {/* Content */}
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold tracking-tight">
                  {stat.value}
                </p>
              </div>

              {/* Animated Underline */}
              <motion.div
                className="h-1 w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </Card>
        </motion.div>
      ))}

      {/* External Link Card (if available) */}
      {externalUrl && (
        <motion.div
          className="col-span-1 sm:col-span-2 lg:col-span-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20 hover:border-primary/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Official Website
                </p>
                <p className="text-sm text-primary font-medium truncate max-w-md">
                  {externalUrl}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Visit Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
