// app/api/ipfs/[cid]/route.ts

import { NextRequest, NextResponse } from "next/server";

// Cache với Uint8Array thay vì Buffer
const imageCache = new Map<
  string,
  {
    data: Uint8Array;
    mimetype: string;
    filename: string;
  }
>();

/**
 * Returns a default placeholder image (1x1 transparent PNG)
 */
function getDefaultPlaceholderImage() {
  // 1x1 transparent PNG base64
  const transparentPng = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
    "base64"
  );

  return new NextResponse(transparentPng, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=60",
    },
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: cid } = await params;

  try {
    // Check cache
    if (imageCache.has(cid)) {
      const cached = imageCache.get(cid)!;
      console.log(`✅ Cache hit for CID: ${cid}`);

      return new NextResponse(Buffer.from(cached.data), {
        status: 200,
        headers: {
          "Content-Type": cached.mimetype,
          "Cache-Control": "public, max-age=31536000, immutable",
          "Content-Disposition": `inline; filename="${cached.filename}"`,
        },
      });
    }

    console.log(`❌ Cache miss for CID: ${cid}, fetching from IPFS...`);

    // Fetch từ IPFS
    const response = await fetch(
      `https://violet-additional-carp-244.mypinata.cloud/ipfs/${cid}?pinataGatewayToken=3HPxXRZy3NOcRqqWhagoC7T2E-bCrjyiIduAc6wv0QuxlxxQcraRALX7or9D601T`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      console.error(`Failed to fetch from IPFS: ${response.statusText}`);
      return getDefaultPlaceholderImage();
    }

    const contentType = response.headers.get("content-type") || "";

    // Check if response is JSON-wrapped or direct image
    let bytes: Uint8Array;
    let mimetype: string;
    let filename: string;

    if (contentType.includes("application/json")) {
      // Handle JSON-wrapped response
      try {
        const wrappedData = await response.json();
        // Decode base64 thành Uint8Array
        const binaryString = atob(wrappedData.data);
        bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        mimetype = wrappedData.mimetype || "image/png";
        filename = wrappedData.filename || "image";
      } catch (jsonError) {
        console.error(`Error parsing JSON response for CID ${cid}:`, jsonError);
        return getDefaultPlaceholderImage();
      }
    } else {
      // Handle direct image response
      try {
        const arrayBuffer = await response.arrayBuffer();
        bytes = new Uint8Array(arrayBuffer);
        mimetype = contentType || "image/png";
        filename = cid.slice(0, 20) || "image";
      } catch (bufferError) {
        console.error(
          `Error reading image buffer for CID ${cid}:`,
          bufferError
        );
        return getDefaultPlaceholderImage();
      }
    }

    // Cache result
    imageCache.set(cid, {
      data: bytes,
      mimetype: mimetype,
      filename: filename,
    });

    console.log(`✅ Cached CID: ${cid}, size: ${bytes.length} bytes`);

    // Return image
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": mimetype,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Disposition": `inline; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error(`❌ Error fetching IPFS image (CID: ${cid}):`, error);
    // Return placeholder image instead of JSON error to prevent UI breaks
    return getDefaultPlaceholderImage();
  }
}

// Optional: API để check cache stats
export async function HEAD(request: NextRequest) {
  return NextResponse.json({
    cacheSize: imageCache.size,
    cachedCIDs: Array.from(imageCache.keys()),
  });
}
