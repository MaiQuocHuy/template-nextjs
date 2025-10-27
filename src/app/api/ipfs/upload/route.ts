/**
 * API Route: Upload to IPFS via Pinata
 * Handles file and metadata uploads from client-side
 * Prevents CORS issues by proxying uploads through server
 */

import { NextRequest, NextResponse } from "next/server";
import { PinataSDK } from "pinata";

// Initialize Pinata SDK
const pinata = new PinataSDK({
  pinataJwt: process.env.PINATA_JWT!,
  pinataGateway: process.env.PINATA_GATEWAY_URL!,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const metadata = formData.get("metadata") as string | null;

    // Upload file to IPFS
    if (file) {
      console.log("📤 Uploading file to IPFS:", file.name);

      const upload = await pinata.upload.public.file(file);

      console.log("✅ File uploaded to IPFS:", upload.cid);

      return NextResponse.json({
        success: true,
        cid: upload.cid,
        type: "file",
      });
    }

    // Upload metadata JSON to IPFS
    if (metadata) {
      const metadataObj = JSON.parse(metadata);
      console.log("📤 Uploading metadata to IPFS");

      const upload = await pinata.upload.public.json(metadataObj);

      console.log("✅ Metadata uploaded to IPFS:", upload.cid);

      return NextResponse.json({
        success: true,
        cid: upload.cid,
        type: "metadata",
      });
    }

    return NextResponse.json(
      { success: false, error: "No file or metadata provided" },
      { status: 400 }
    );
  } catch (error) {
    console.error("❌ IPFS upload error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Upload failed",
      },
      { status: 500 }
    );
  }
}
