/**
 * API Route: List NFT for Sale
 * POST /api/nfts/[id]/list
 * Lists an NFT on the marketplace with price and duration
 */

import { NextRequest, NextResponse } from "next/server";

export interface ListNFTPayload {
  price: string;
  duration?: string;
  listed: boolean;
}

export interface ListNFTResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    price: string;
    duration?: string;
    listed: boolean;
    listedAt: string;
  };
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body: ListNFTPayload = await request.json();

    // Validate payload
    if (!body.price || parseFloat(body.price) <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Price must be greater than 0",
        },
        { status: 400 }
      );
    }

    // Simulate network delay (listing transaction)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate successful listing
    const response: ListNFTResponse = {
      success: true,
      message: "NFT listed successfully!",
      data: {
        id,
        price: body.price,
        duration: body.duration,
        listed: body.listed,
        listedAt: new Date().toISOString(),
      },
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Error listing NFT:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to list NFT. Please try again.",
      },
      { status: 500 }
    );
  }
}
