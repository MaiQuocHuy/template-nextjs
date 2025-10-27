// lib/ipfsFetcher.ts

import { ipfsCache } from "./pinataCache";


export interface IPFSImageData {
  url: string;
  mimetype: string;
  filename: string;
  size: number;
}

export const fetchIPFSImage = async (cid: string): Promise<IPFSImageData> => {
  // Check cache first
  const cachedUrl = ipfsCache.get(cid);
  if (cachedUrl) {
    console.log(`Cache hit for CID: ${cid}`);
    return {
      url: cachedUrl,
      mimetype: "", // We don't store mimetype in simple cache
      filename: "",
      size: 0,
    };
  }

  console.log(`Cache miss for CID: ${cid}, fetching...`);

  try {
    // Fetch from IPFS gateway
    const response = await fetch(`https://gateway.pinata.cloud/ipfs/${cid}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch IPFS data: ${response.statusText}`);
    }

    const wrappedData = await response.json();

    // Decode base64 to binary
    const binaryString = atob(wrappedData.data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Create blob and URL
    const blob = new Blob([bytes], { type: wrappedData.mimetype });
    const url = URL.createObjectURL(blob);

    // Cache the result
    ipfsCache.set(cid, url, wrappedData.mimetype);

    return {
      url,
      mimetype: wrappedData.mimetype,
      filename: wrappedData.filename,
      size: wrappedData.size,
    };
  } catch (error) {
    console.error(`Error fetching IPFS image (CID: ${cid}):`, error);
    throw error;
  }
};

// Prefetch multiple images
export const prefetchIPFSImages = async (cids: string[]): Promise<void> => {
  const promises = cids.map((cid) =>
    fetchIPFSImage(cid).catch((err) => {
      console.error(`Failed to prefetch ${cid}:`, err);
      return null;
    })
  );

  await Promise.all(promises);
};
