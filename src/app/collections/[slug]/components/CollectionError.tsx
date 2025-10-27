/**
 * Collection Error Component
 * Beautiful error state with retry option
 */

"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertCircle, RefreshCcw, Home } from "lucide-react";
import Link from "next/link";

interface CollectionErrorProps {
  message: string;
}

export function CollectionError({ message }: CollectionErrorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-6 bg-card/50 backdrop-blur-sm border-2 border-destructive/20">
        {/* Error Icon with Animation */}
        <div className="inline-flex p-4 rounded-full bg-destructive/10 animate-pulse">
          <AlertCircle className="h-12 w-12 text-destructive" />
        </div>

        {/* Error Message */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Collection Not Found</h2>
          <p className="text-muted-foreground">{message}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            className="flex-1"
          >
            <RefreshCcw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
          <Button asChild className="flex-1">
            <Link href="/collections">
              <Home className="h-4 w-4 mr-2" />
              Browse Collections
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
