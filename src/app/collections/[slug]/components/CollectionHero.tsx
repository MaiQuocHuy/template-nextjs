/**
 * Collection Hero Section
 * Beautiful hero banner with gradient overlays and collection information
 */

"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CheckCircle2,
  ExternalLink,
  Share2,
  Heart,
  MoreHorizontal,
} from "lucide-react";
import { AddressText } from "@/components/atoms/AddressText";

interface CollectionHeroProps {
  name: string;
  symbol: string;
  description: string;
  bannerUrl: string;
  avatarUrl: string;
  creator: string;
  collectionAddress: string;
  categories?: string[];
}

export function CollectionHero({
  name,
  symbol,
  description,
  bannerUrl,
  avatarUrl,
  creator,
  collectionAddress,
  categories = [],
}: CollectionHeroProps) {
  const [isFavorite, setIsFavorite] = React.useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className="relative w-full overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Banner with Gradient Overlay */}
      <div className="relative w-full h-[400px] md:h-[500px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={bannerUrl}
            alt={`${name} banner`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>

        {/* Gradient Overlays for Modern Look */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-transparent to-blue-900/30" />

        {/* Animated Mesh Gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700" />
        </div>
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 md:px-6 pb-12">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
            {/* Collection Avatar */}
            <motion.div
              className="relative group"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"
                animate={{
                  opacity: [0.75, 1, 0.75],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <Avatar className="relative h-28 w-28 md:h-36 md:w-36 border-4 border-background shadow-2xl">
                <AvatarImage src={avatarUrl} alt={name} />
                <AvatarFallback className="text-4xl font-bold">
                  {name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </motion.div>

            {/* Collection Info */}
            <motion.div
              className="flex-1 space-y-4"
              variants={containerVariants}
            >
              {/* Title & Verification */}
              <motion.div
                className="flex flex-wrap items-center gap-3"
                variants={itemVariants}
              >
                <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl tracking-tight">
                  {name}
                </h1>
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: 0.5,
                  }}
                >
                  <CheckCircle2 className="h-8 w-8 md:h-10 md:w-10 text-blue-500 drop-shadow-lg flex-shrink-0" />
                </motion.div>
              </motion.div>

              {/* Symbol & Creator */}
              <motion.div
                className="flex flex-wrap items-center gap-4 text-white/90"
                variants={itemVariants}
              >
                <Badge
                  variant="secondary"
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-4 py-1.5 text-sm font-medium"
                >
                  {symbol}
                </Badge>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white/70">Created by</span>
                  <AddressText
                    address={creator as `0x${string}`}
                    className="text-white font-medium hover:text-blue-400 transition-colors"
                  />
                </div>
              </motion.div>

              {/* Description */}
              {description && (
                <motion.p
                  className="text-white/90 text-base md:text-lg max-w-3xl leading-relaxed drop-shadow-lg line-clamp-2"
                  variants={itemVariants}
                >
                  {description}
                </motion.p>
              )}

              {/* Categories */}
              {categories.length > 0 && (
                <motion.div
                  className="flex flex-wrap gap-2"
                  variants={itemVariants}
                >
                  {categories.slice(0, 4).map((category, index) => (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <Badge
                        variant="secondary"
                        className="bg-white/5 backdrop-blur-md text-white border border-white/20 hover:bg-white/10 transition-colors"
                      >
                        {category}
                      </Badge>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-wrap gap-3 mt-4 md:mt-0"
              variants={itemVariants}
            >
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all"
                >
                  <motion.div
                    animate={
                      isFavorite
                        ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
                        : {}
                    }
                    transition={{ duration: 0.5 }}
                  >
                    <Heart
                      className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                    />
                  </motion.div>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all"
                >
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
