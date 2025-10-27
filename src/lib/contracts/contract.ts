import MarketplaceABI from "@/artifacts/contracts/Marketplace.json";
import NFTCollectionFactoryABI from "@/artifacts/contracts/NFTCollectionFactory.json";
import MarketplaceFeeManagerABI from "@/artifacts/contracts/MarketplaceFeeManager.json";
import NFTCollectionABI from "@/artifacts/contracts/NFTCollection.json";

const marketplaceContract = {
  address: process.env.NEXT_PUBLIC_MARKETPLACE_ADDRESS as `0x${string}`, // Replace with your deployed address
  abi: MarketplaceABI.abi,
} as const;

const factoryContract = {
  address: process.env
    .NEXT_PUBLIC_NFT_COLLECTION_FACTORY_ADDRESS as `0x${string}`, // Replace with your deployed address
  abi: NFTCollectionFactoryABI.abi,
} as const;

const feeManagerContract = {
  address: process.env
    .NEXT_PUBLIC_MARKETPLACE_FEE_MANAGER_ADDRESS as `0x${string}`, // Replace with your deployed address
  abi: MarketplaceFeeManagerABI.abi,
} as const;

// This ABI is used for interacting with any collection created by the factory
const nftCollectionContract = {
  abi: NFTCollectionABI.abi,
} as const;

export {
  marketplaceContract,
  factoryContract,
  feeManagerContract,
  nftCollectionContract,
};
