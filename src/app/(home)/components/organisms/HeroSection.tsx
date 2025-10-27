/**
 * HeroSection Component
 * Main banner with headline, description, and CTA buttons
 * Features gradient background and animated elements
 */

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { stats } from "@/lib/mockData";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-24 dark:from-gray-950 dark:via-purple-950/20 dark:to-pink-950/20">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 -top-1/4 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 blur-3xl" />
        <div className="absolute -right-1/4 top-1/4 h-96 w-96 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl" />
        <div className="absolute -bottom-1/4 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-br from-pink-400/20 to-indigo-400/20 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <Badge
            variant="secondary"
            className="mb-6 bg-white/80 px-4 py-2 text-sm backdrop-blur-sm dark:bg-black/60"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Welcome to the Future of Digital Art
          </Badge>

          {/* Main Headline */}
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Discover, Mint, and Trade{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Unique NFTs
            </span>
          </h1>

          {/* Subheading */}
          <p className="mb-10 text-lg text-muted-foreground sm:text-xl md:text-2xl">
            Join the community-driven marketplace for digital creators and
            collectors. Create, buy, and sell extraordinary digital assets.
          </p>

          {/* CTA Buttons */}
          <div className="mb-16 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              asChild
              className="group bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-8 py-6 text-lg font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/50"
            >
              <Link href="/marketplace">
                Explore NFTs
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-2 px-8 py-6 text-lg font-semibold transition-all hover:scale-105"
            >
              <Link href="/create">
                Create NFT
                <Sparkles className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div className="rounded-2xl bg-white/60 p-6 backdrop-blur-sm transition-all hover:bg-white/80 dark:bg-black/40 dark:hover:bg-black/60">
              <div className="mb-2 text-3xl font-bold text-primary">
                {stats.totalItems}
              </div>
              <div className="text-sm text-muted-foreground">Total Items</div>
            </div>
            <div className="rounded-2xl bg-white/60 p-6 backdrop-blur-sm transition-all hover:bg-white/80 dark:bg-black/40 dark:hover:bg-black/60">
              <div className="mb-2 text-3xl font-bold text-primary">
                {stats.totalCreators}
              </div>
              <div className="text-sm text-muted-foreground">Creators</div>
            </div>
            <div className="rounded-2xl bg-white/60 p-6 backdrop-blur-sm transition-all hover:bg-white/80 dark:bg-black/40 dark:hover:bg-black/60">
              <div className="mb-2 text-3xl font-bold text-primary">
                {stats.totalVolume}
              </div>
              <div className="text-sm text-muted-foreground">Total Volume</div>
            </div>
            <div className="rounded-2xl bg-white/60 p-6 backdrop-blur-sm transition-all hover:bg-white/80 dark:bg-black/40 dark:hover:bg-black/60">
              <div className="mb-2 flex items-center justify-center gap-2 text-3xl font-bold text-primary">
                <TrendingUp className="h-6 w-6" />
                {stats.floorPrice}
              </div>
              <div className="text-sm text-muted-foreground">Floor Price</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
