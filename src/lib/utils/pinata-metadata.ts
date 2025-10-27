/**
 * Pinata Metadata Fetcher
 * Utility for fetching file metadata from Pinata API including keyvalues (categories)
 */

export interface PinataFileMetadata {
  id: string;
  name: string;
  cid: string;
  size: number;
  number_of_files: number;
  mime_type: string;
  group_id: string | null;
  keyvalues: {
    category_1?: string;
    category_2?: string;
    category_3?: string;
    collection_name?: string;
    created_at?: string;
    creator?: string;
    file_id?: string;
    original_filename?: string;
    original_mimetype?: string;
  };
  created_at: string;
}

export interface PinataApiResponse {
  data: {
    files: PinataFileMetadata[];
    next_page_token?: string;
  };
}

/**
 * Extract CID from various URL formats
 */
export function extractCIDFromUrl(url: string): string {
  if (!url) return "";

  // If it's already a plain CID, return it
  if (!url.includes("/") && !url.includes("://")) {
    return url;
  }

  // Extract CID from various URL patterns
  const patterns = [
    /ipfs\/([a-zA-Z0-9]+)/i, // https://gateway.pinata.cloud/ipfs/CID
    /\/([a-zA-Z0-9]+)$/i, // /api/ipfs/CID or ending with CID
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

/**
 * Fetch metadata for a file from Pinata API by CID
 */
export async function fetchPinataMetadata(
  cid: string
): Promise<PinataFileMetadata | null> {
  const cleanCID = extractCIDFromUrl(cid);

  if (!cleanCID) {
    console.error("Invalid CID provided");
    return null;
  }

  try {
    const response = await fetch(
      `https://api.pinata.cloud/v3/files/public?cid=${cleanCID}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`,
        },
        cache: "no-store", // Always fetch fresh metadata
      }
    );

    if (!response.ok) {
      console.error(
        `Failed to fetch Pinata metadata: ${response.status} ${response.statusText}`
      );
      return null;
    }

    const data: PinataApiResponse = await response.json();

    if (data.data.files && data.data.files.length > 0) {
      return data.data.files[0];
    }

    return null;
  } catch (error) {
    console.error(`Error fetching Pinata metadata for CID ${cleanCID}:`, error);
    return null;
  }
}

/**
 * Extract categories from Pinata metadata keyvalues
 */
export function extractCategories(
  keyvalues: PinataFileMetadata["keyvalues"]
): string[] {
  const categories: string[] = [];

  if (keyvalues.category_1) categories.push(keyvalues.category_1);
  if (keyvalues.category_2) categories.push(keyvalues.category_2);
  if (keyvalues.category_3) categories.push(keyvalues.category_3);

  return categories;
}

/**
 * Fetch collection metadata with categories
 * Returns both metadata and extracted categories
 */
export async function fetchCollectionMetadata(avatarUrl: string): Promise<{
  metadata: PinataFileMetadata | null;
  categories: string[];
  imageUrl: string;
}> {
  const cid = extractCIDFromUrl(avatarUrl);
  const metadata = await fetchPinataMetadata(cid);

  const categories = metadata ? extractCategories(metadata.keyvalues) : [];
  const imageUrl = cid ? `/api/ipfs/${cid}` : "";

  return {
    metadata,
    categories,
    imageUrl,
  };
}
