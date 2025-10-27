import React from "react";
import NFTNotFound from "./NFTNotFound";
import { NFTDetails } from "./NFTDetails";
import { getNFTById } from "@/lib/api/nft";

const NFTDetailsContent = async ({
  tokenId,
  collectionAddress,
}: {
  tokenId: string;
  collectionAddress: string;
}) => {
  if (!tokenId || !collectionAddress) {
    return <NFTNotFound id={tokenId} />;
  }

  // Pass NFT data to Client Component - event handlers are defined there
  return <NFTDetails tokenId={tokenId} collectionAddress={collectionAddress} />;
};

export default NFTDetailsContent;
