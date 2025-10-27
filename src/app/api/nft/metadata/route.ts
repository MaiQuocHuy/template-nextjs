/**
 * API Route: Fetch NFT Metadata
 * Securely fetches NFT metadata from IPFS with server-side gateway token
 * Prevents exposure of sensitive tokens to client-side
 */

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tokenURI = searchParams.get("tokenURI");

    if (!tokenURI) {
      return NextResponse.json(
        { error: "tokenURI parameter is required" },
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

    // Fetch metadata with server-side token
    const metadataUrl = `${tokenURI}?pinataGatewayToken=${gatewayToken}`;

    const response = await fetch(metadataUrl, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch metadata: ${response.statusText}`);
    }

    const metadata = await response.json();

    // Return metadata to client
    return NextResponse.json({
      success: true,
      metadata,
    });
  } catch (error) {
    console.error("Error fetching NFT metadata:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
