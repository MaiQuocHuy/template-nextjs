// lib/hooks/useCollectionMetadata.ts
import { useQuery } from "@tanstack/react-query";
import { fetchCollectionMetadata } from "@/lib/utils/pinata-metadata";
import { getIPFSImageUrl } from "@/lib/utils/ipfs-fetcher";

export function useCollectionMetadata(avatarCollection: string) {
  return useQuery({
    queryKey: ["collectionMetadata", avatarCollection],
    queryFn: async () => {
      try {
        const { metadata, categories, imageUrl } =
          await fetchCollectionMetadata(avatarCollection);
        return {
          categories,
          imageUrl,
          bannerUrl: imageUrl,
        };
      } catch {
        const fallbackCid = avatarCollection.split("/").pop() || "";
        const fallbackUrl = getIPFSImageUrl(fallbackCid);
        return {
          categories: [],
          imageUrl: fallbackUrl,
          bannerUrl: fallbackUrl,
        };
      }
    },
    enabled: !!avatarCollection,
    staleTime: 1000 * 60 * 10, // 10 minutes caching
  });
}
