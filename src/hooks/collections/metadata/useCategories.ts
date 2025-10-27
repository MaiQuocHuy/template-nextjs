import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";
import { nftCollectionContract } from "@/lib/contracts/contract";
import { useMemo } from "react";
import { useReadContract } from "wagmi";

const useCategories = (collectionAddress: string) => {
  const {
    data: collectionStats,
    isLoading: isLoadingContract,
    error: contractError,
    refetch,
  } = useReadContract({
    ...nftCollectionContract,
    address: collectionAddress as `0x${string}`,
    functionName: "getCollectionStats",
    query: {
      enabled: !!collectionAddress,
    },
  });

  // Extract imageURL from collectionStats
  const imageURL = useMemo(() => {
    if (!collectionStats) return "";
    return (collectionStats as any)[4] || "";
  }, [collectionStats]);

  // Use the metadata hook at the top level (not inside useEffect)
  const { data: metadataData, isLoading: isLoadingMetadata } =
    useCollectionMetadata(imageURL);

  return {
    categories: metadataData?.categories || [],
    isLoading: isLoadingContract || isLoadingMetadata,
    error: contractError,
    refetch,
  };
};

export default useCategories;
