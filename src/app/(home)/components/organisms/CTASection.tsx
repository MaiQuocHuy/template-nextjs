/**
 * CTASection Component
 * Call-to-action section with gradient background
 * Encourages users to join the platform
 */

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 py-20 sm:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-white blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-white blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-white/20 p-4 backdrop-blur-sm">
              <Sparkles className="h-12 w-12 text-white" />
            </div>
          </div>

          {/* Headline */}
          <h2 className="mb-6 text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Ready to Start Your NFT Journey?
          </h2>

          {/* Description */}
          <p className="mb-10 text-lg text-white/90 sm:text-xl md:text-2xl">
            Mint, sell, and trade NFTs with zero coding required. Join thousands
            of creators and collectors building the future of digital ownership.
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            asChild
            className="group mb-12 bg-white px-8 py-6 text-lg font-semibold text-purple-600 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
          >
            <Link href="/signup">
              Join Now - It&apos;s Free
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          {/* Features Grid */}
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/20">
              <div className="mb-3 flex justify-center">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Lightning Fast
              </h3>
              <p className="text-sm text-white/80">
                Create and list NFTs in seconds with our streamlined process
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/20">
              <div className="mb-3 flex justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Secure & Trusted
              </h3>
              <p className="text-sm text-white/80">
                Enterprise-grade security protecting your digital assets
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/20">
              <div className="mb-3 flex justify-center">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Creator Friendly
              </h3>
              <p className="text-sm text-white/80">
                Low fees and tools designed for artists and collectors
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
}
