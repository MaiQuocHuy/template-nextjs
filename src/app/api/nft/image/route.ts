/**
 * API Route: Proxy NFT Images
 * Securely proxies IPFS images through server-side with gateway token
 * Prevents token exposure and enables proper caching
 */

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const imageUri = searchParams.get("imageUri");
    console.log("Received imageUri:", imageUri);
    if (!imageUri) {
      return NextResponse.json(
        { error: "imageUri parameter is required" },
        { status: 400 }
      );
    }

    // Securely use server-side only gateway token
    const gatewayToken = process.env.PINATA_GATEWAY_TOKEN;

    if (!gatewayToken) {
      console.error("PINATA_GATEWAY_TOKEN not configured");
      return NextResponse.json(
        { error: "Gateway configuration error" },
        { status: 500 }
      );
    }

    // Fetch image with server-side token
    const imageUrl = `${imageUri}?pinataGatewayToken=${gatewayToken}`;

    const response = await fetch(imageUrl, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const imageBlob = await response.blob();
    const contentType = response.headers.get("content-type") || "image/jpeg";

    // Return image with proper caching headers
    return new NextResponse(imageBlob, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch (error) {
    console.error("Error proxying NFT image:", error);

    // Return a placeholder image or error response
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
