/**
 * API Route: Fetch IPFS Metadata
 * Securely fetches NFT metadata from IPFS using server-side gateway token
 */

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const uri = searchParams.get("uri");

    if (!uri) {
      return NextResponse.json(
        { error: "URI parameter is required" },
        { status: 400 }
      );
    }

    // Construct the gateway URL with server-side token
    const gatewayUrl = `${uri}?pinataGatewayToken=${process.env.PINATA_GATEWAY_TOKEN}`;

    console.log("📥 Fetching metadata from:", uri);

    const response = await fetch(gatewayUrl, {
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 3600, // Cache for 1 hour
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch metadata: ${response.statusText}`);
    }

    const metadata = await response.json();

    console.log("✅ Metadata fetched successfully");

    return NextResponse.json(metadata, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("❌ Metadata fetch error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to fetch metadata",
      },
      { status: 500 }
    );
  }
}
