/**
 * Custom Hook: useNFTMetadata
 * Securely fetches NFT metadata using server-side API routes
 * Implements caching and error handling
 */

"use client";

import { fixIpfsUrl } from "@/lib/utils/fixIpfsUrl";
import { useState, useEffect } from "react";

export interface NFTMetadata {
  name?: string;
  description?: string;
  image?: string;
  attributes?: Array<{
    trait_type: string;
    value: string | number;
  }>;
}

interface UseNFTMetadataResult {
  metadata: NFTMetadata | null;
  imageUrl: string;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Securely fetch NFT metadata without exposing gateway tokens
 * @param tokenURI - The IPFS URI for the NFT metadata
 * @param fallbackImage - Fallback image URL if metadata fails to load
 */
export function useNFTMetadata(
  tokenURI: string | undefined,
  fallbackImage: string = "/placeholder-nft.svg"
): UseNFTMetadataResult {
  const [metadata, setMetadata] = useState<NFTMetadata | null>(null);
  const [imageUrl, setImageUrl] = useState<string>(fallbackImage);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!tokenURI) {
      setIsLoading(false);
      return;
    }

    const fetchMetadata = async () => {
      setIsLoading(true);
      setError(null);

      try {
        tokenURI = fixIpfsUrl(tokenURI);
        // Fetch metadata through secure API route
        const response = await fetch(`/api/nft/metadata?tokenURI=${tokenURI}`);

        if (!response.ok) {
          throw new Error(`Failed to fetch metadata: ${response.statusText}`);
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || "Failed to fetch metadata");
        }

        setMetadata(data.metadata);

        // If metadata has an image, use secure image proxy
        if (data.metadata.image) {
          const secureImageUrl = `/api/nft/image?imageUri=${data.metadata.image}`;
          setImageUrl(secureImageUrl);
        }
      } catch (err) {
        console.error("Error fetching NFT metadata:", err);
        setError(err instanceof Error ? err : new Error("Unknown error"));
        setImageUrl(fallbackImage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMetadata();
  }, [tokenURI, fallbackImage]);

  return {
    metadata,
    imageUrl,
    isLoading,
    error,
  };
}
