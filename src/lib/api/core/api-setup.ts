"use client";

import { useEffect } from "react";
import {
  setupAuthInterceptor,
  setupLoggingInterceptor,
  setupErrorHandlingInterceptor,
} from "@/lib/api/core/api-client";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

/**
 * API Setup Component
 *
 * Sets up API interceptors once when app loads
 * Must be rendered inside SessionProvider
 */
export function APISetup() {
  const { data: session } = useSession();

  useEffect(() => {
    // Auth interceptor - automatically adds Bearer token
    setupAuthInterceptor(async () => {
      return session?.accessToken as string | undefined;
    });

    // Logging interceptor (development only)
    setupLoggingInterceptor();

    // Global error handling
    setupErrorHandlingInterceptor({
      onUnauthorized: () => {
        toast.error("Please login to continue");
        window.location.href = "/login";
      },
      onForbidden: () => {
        toast.error("Access denied");
      },
      onServerError: (error) => {
        toast.error("Something went wrong. Please try again.");
        console.error("Server error:", error);
      },
    });
  }, [session?.accessToken]);

  return null; // This component doesn't render anything
}
