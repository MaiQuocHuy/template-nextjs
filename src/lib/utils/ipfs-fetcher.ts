/**
 * IPFS Image Fetcher Utilities
 * Helper functions for fetching and validating IPFS images through our API proxy
 */

/**
 * Fetch IPFS image through our API proxy
 * @param cid - The IPFS CID (Content Identifier)
 * @param options - Fetch options
 * @returns Response object
 */
export async function fetchIPFSImage(
  cid: string,
  options?: RequestInit
): Promise<Response> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const apiUrl = `${baseUrl}/api/ipfs/${cid}`;

  try {
    const response = await fetch(apiUrl, {
      ...options,
      // Default to no-store for server-side, but allow override
      cache: options?.cache || "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch IPFS image: ${response.status} ${response.statusText}`
      );
    }

    return response;
  } catch (error) {
    console.error(`❌ Error fetching IPFS image (CID: ${cid}):`, error);
    throw error;
  }
}

/**
 * Get IPFS image URL for client-side rendering
 * @param cid - The IPFS CID (Content Identifier)
 * @returns URL string for use in img src or Next.js Image component
 */
export function getIPFSImageUrl(cid: string): string {
  return `/api/ipfs/${cid}`;
}

/**
 * Validate IPFS image existence and get metadata
 * @param cid - The IPFS CID
 * @returns Object with status and metadata
 */
export async function validateIPFSImage(cid: string): Promise<{
  exists: boolean;
  contentType?: string;
  size?: number;
  error?: string;
}> {
  try {
    const response = await fetchIPFSImage(cid, { method: "HEAD" });

    return {
      exists: response.ok,
      contentType: response.headers.get("content-type") || undefined,
      size: parseInt(response.headers.get("content-length") || "0", 10),
    };
  } catch (error) {
    return {
      exists: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Extract CID from various IPFS URL formats
 * @param url - IPFS URL or CID
 * @returns Clean CID string
 */
export function extractCIDFromUrl(url: string): string {
  // If it's already a plain CID, return it
  if (!url.includes("/") && !url.includes("://")) {
    return url;
  }

  // Extract CID from various URL patterns
  const patterns = [
    /ipfs\/([a-zA-Z0-9]+)/i, // https://gateway.pinata.cloud/ipfs/CID
    /\/([a-zA-Z0-9]+)$/i, // /api/ipfs/CID
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  // If no pattern matches, return original
  return url;
}
