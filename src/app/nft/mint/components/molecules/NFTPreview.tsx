/**
 * NFTPreview Component
 * Live preview of NFT being created with metadata
 */

"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { NFTPreviewData } from "../organisms/MintNFTForm";

interface NFTPreviewProps extends Partial<NFTPreviewData> {}

export function NFTPreview({
  name,
  description,
  imageFile,
  royalty,
  listForSale,
}: NFTPreviewProps) {
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>("");

  // Create preview URL from file
  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setImagePreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setImagePreviewUrl("");
    }
  }, [imageFile]);

  return (
    <Card className="sticky top-24 overflow-hidden border-2 shadow-xl">
      <CardHeader className="bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10">
        <CardTitle className="flex items-center gap-2">
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            NFT Preview
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* NFT Image Preview */}
        <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
          {imagePreviewUrl ? (
            <Image
              src={imagePreviewUrl}
              alt={name || "NFT Preview"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <ImageIcon className="mb-4 h-16 w-16 opacity-20" />
              <p className="text-sm">Upload an image to preview</p>
            </div>
          )}
        </div>

        {/* NFT Details */}
        <div className="p-6">
          <h3 className="mb-2 text-2xl font-bold">{name || "Untitled NFT"}</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            {description || "No description provided"}
          </p>

          {/* Price Section */}
          {(listForSale || (royalty !== undefined && royalty > 0)) && (
            <>
              <Separator className="my-4" />
              <div>
                <p className="mb-1 text-xs text-muted-foreground">Royalty</p>
                <p className="text-2xl font-bold text-primary">
                  {((royalty || 0) / 100).toFixed(2)} %
                </p>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
