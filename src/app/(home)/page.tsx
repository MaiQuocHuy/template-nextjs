/**
 * NFT Marketplace Home Page
 * Modern, Mintable-inspired landing page with all marketplace features
 * Built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui
 */

"use client";

import { HeroSection } from "@/app/(home)/components/organisms/HeroSection";
import { NFTCard } from "@/app/nft/mint/components/molecules/NFTCard";
import { CollectionCard } from "@/app/(home)/components/organisms/CollectionCard";
import { CategoryCard } from "@/app/(home)/components/organisms/CategoryCard";
import { CTASection } from "@/app/(home)/components/organisms/CTASection";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { featuredNFTs, trendingCollections, categories } from "@/lib/mockData";
import { ArrowRight, TrendingUp, Flame } from "lucide-react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Trending Collections Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="mb-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-2">
                <Flame className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Trending Collections
                </h2>
                <p className="text-muted-foreground">
                  Top collections in the last 24 hours
                </p>
              </div>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/collections">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Collections Carousel */}
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
                stopOnInteraction: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {trendingCollections.map((collection) => (
                <CarouselItem
                  key={collection.id}
                  className="pl-2 md:basis-1/2 md:pl-4 lg:basis-1/3"
                >
                  <CollectionCard {...collection} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>

          {/* Mobile View All Button */}
          <div className="mt-6 flex justify-center sm:hidden">
            <Button asChild>
              <Link href="/collections">
                View All Collections
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured NFTs Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 dark:from-gray-950 dark:to-gray-900 sm:py-24">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="mb-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-2">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Featured NFTs
                </h2>
                <p className="text-muted-foreground">
                  Hand-picked collection of outstanding digital art
                </p>
              </div>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/marketplace">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* NFTs Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredNFTs.map((nft) => (
              <NFTCard key={nft.id} {...nft} />
            ))}
          </div>

          {/* Mobile View All Button */}
          <div className="mt-8 flex justify-center sm:hidden">
            <Button asChild>
              <Link href="/marketplace">
                Explore Marketplace
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Explore by Category Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Explore by Category
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Browse through our diverse collection of NFTs organized by type
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <CTASection />

      {/* How It Works Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Get started with NFTs in just a few simple steps
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-2xl font-bold text-white shadow-lg">
                  1
                </div>
              </div>
              <h3 className="mb-2 text-xl font-bold">Connect Your Wallet</h3>
              <p className="text-muted-foreground">
                Connect your crypto wallet to start buying, selling, or creating
                NFTs
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-2xl font-bold text-white shadow-lg">
                  2
                </div>
              </div>
              <h3 className="mb-2 text-xl font-bold">Create or Browse</h3>
              <p className="text-muted-foreground">
                Create your own NFTs or explore thousands of digital assets from
                talented creators
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-indigo-500 text-2xl font-bold text-white shadow-lg">
                  3
                </div>
              </div>
              <h3 className="mb-2 text-xl font-bold">Buy & Sell</h3>
              <p className="text-muted-foreground">
                Start trading NFTs with confidence on our secure marketplace
                platform
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
