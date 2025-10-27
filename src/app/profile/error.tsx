/**
 * Profile Page Error Boundary
 * Handles errors that occur during profile page rendering
 * Route: /profile/error.tsx
 */

"use client";

import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

interface ProfileErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProfileError({ error, reset }: ProfileErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Profile page error:", error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Error Alert */}
      <Alert
        variant="destructive"
        className="mb-6 animate-in fade-in duration-500"
      >
        <AlertCircle className="h-5 w-5" />
        <AlertTitle className="text-lg font-semibold">
          Something went wrong!
        </AlertTitle>
        <AlertDescription className="mt-2">
          We encountered an error while loading your profile. This could be due
          to a network issue or a temporary problem with our servers.
        </AlertDescription>
      </Alert>

      {/* Error Details Card */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <CardContent className="pt-6 space-y-6">
          {/* Error Message */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Error Details
            </h3>
            <code className="block p-4 bg-muted rounded-lg text-sm font-mono break-all">
              {error.message || "An unexpected error occurred"}
            </code>
            {error.digest && (
              <p className="text-xs text-muted-foreground mt-2">
                Error ID: {error.digest}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={reset} className="flex-1" variant="default">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button asChild className="flex-1" variant="outline">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Return to Home
              </Link>
            </Button>
          </div>

          {/* Help Text */}
          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              If this problem persists, please contact support or try:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground list-disc list-inside">
              <li>Refreshing the page</li>
              <li>Clearing your browser cache</li>
              <li>Logging out and logging back in</li>
              <li>Checking your internet connection</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
