/**
 * MintNFTClient Component
 * Client component for NFT minting functionality
 * Separates client logic from server rendering
 * Follows Next.js 15 and Wagmi best practices
 */

"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useAccount } from "wagmi";
import { toast } from "sonner";
import { useCollections } from "@/lib/api/collections";
import { Collection } from "@/lib/types/collections";
import {
  MintNFTForm,
  NFTPreviewData,
  type NFTFormData,
} from "./components/organisms/MintNFTForm";
import { NFTPreview } from "./components/molecules/NFTPreview";
import { useMintFlow } from "@/hooks";

// Dynamic imports to reduce initial bundle size
const WalletWarning = dynamic(
  () =>
    import("@/components/atoms/WalletWarning").then((mod) => mod.WalletWarning),
  { ssr: false }
);

const MintButton = dynamic(
  () =>
    import("@/app/nft/mint/components/atoms/MintButton").then(
      (mod) => mod.MintButton
    ),
  { ssr: false }
);

export function MintNFT() {
  const { address, isConnected } = useAccount();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoadingCollections, setIsLoadingCollections] = useState(true);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<NFTPreviewData>({
    name: "",
    description: "",
    image: "",
    collectionId: "",
    listForSale: false,
    price: "",
    royalty: 0,
    imageFile: null,
  });

  // Fetch user's collections
  const { data: rawCollections } = useCollections({
    where: { creator: address as `0x${string}` },
  });

  // Use the unified mint flow hook
  const mintFlow = useMintFlow();

  // Process collections data
  useEffect(() => {
    if (!rawCollections || rawCollections.length === 0) {
      setCollections([]);
      setIsLoadingCollections(false);
      return;
    }

    const processedCollections = rawCollections.map((c: any) => ({
      ...c,
      categories: c.categories || [],
      imageUrl: c.imageUrl || undefined,
      bannerUrl: c.bannerUrl || undefined,
      totalItems: c.totalItems || 0,
      totalVolume: c.totalVolume || 0,
      verified: c.verified || false,
      featured: c.featured || false,
      trending: c.trending || false,
      creator:
        typeof c.creator === "string"
          ? { address: c.creator, name: c.creator, avatarUrl: "" }
          : c.creator,
    })) as Collection[];

    setCollections(processedCollections);
    setIsLoadingCollections(false);
  }, [rawCollections]);

  // Handle form submission
  const handleSubmit = async (data: NFTFormData) => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!address) {
      toast.error("Wallet address not found");
      return;
    }

    if (!previewData.imageFile) {
      toast.error("Please upload an image");
      return;
    }

    // Start the mint flow
    await mintFlow.startMintFlow({
      name: data.name,
      description: data.description || "",
      file: previewData.imageFile,
      collectionId: data.collectionId,
      royalty: data.royalty,
      listForSale: data.listForSale,
      price: data.price,
    });
  };

  const handleFormChange = (data: NFTFormData, file: File | null) => {
    setPreviewData({
      ...data,
      imageFile: file,
    });
  };

  // Reset form after successful completion
  useEffect(() => {
    if (mintFlow.isCompleted) {
      const timer = setTimeout(() => {
        mintFlow.resetFlow();
        setUploadedFile(null);
        setPreviewData({
          name: "",
          description: "",
          image: "",
          collectionId: "",
          listForSale: false,
          price: "",
          royalty: 0,
          imageFile: null,
        });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [mintFlow.isCompleted, mintFlow]);

  return (
    <>
      {/* Wallet Connection Warning */}
      <WalletWarning />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left Column - Form */}
        <div className="space-y-6">
          <MintNFTForm
            collections={collections}
            isLoadingCollections={isLoadingCollections}
            onSubmit={handleSubmit}
            isProcessing={mintFlow.isProcessing}
            onFormChange={handleFormChange}
          >
            {/* Submit Button */}
            <MintButton
              currentStep={mintFlow.currentStep}
              isProcessing={mintFlow.isProcessing}
            />
          </MintNFTForm>
        </div>

        {/* Right Column - Preview */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <NFTPreview
            name={previewData?.name || ""}
            description={previewData?.description || ""}
            imageFile={previewData?.imageFile || null}
            royalty={previewData?.royalty || 0}
            listForSale={previewData?.listForSale || false}
          />
        </div>
      </div>
    </>
  );
}
