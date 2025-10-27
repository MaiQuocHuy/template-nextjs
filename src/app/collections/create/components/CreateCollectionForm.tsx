/**
 * CreateCollectionForm Component
 * Main form for creating a new collection with validation and API integration
 */

"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Sparkles, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BannerUpload } from "./BannerUpload";
import { CategoryCheckboxGroup } from "./CategoryCheckboxGroup";
import {
  createCollectionSchema,
  slugName,
  type CreateCollectionFormData,
} from "../utils/createCollectionSchema";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { factoryContract } from "@/lib/contracts/contract";
import { waitForTransactionReceipt } from "wagmi/actions";
import { wagmiConfig } from "@/lib/configs/wagmi.config";
import { decodeEventLog } from "viem";
import { v4 as uuidv4 } from "uuid";

export function CreateCollectionForm() {
  const router = useRouter();
  const { address, isConnected, chain } = useAccount();

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  // Check if we're on the right network
  const isCorrectNetwork = chain?.id === 1337; // Ganache local network

  React.useEffect(() => {
    if (isConnected && !isCorrectNetwork) {
      toast.error("Wrong Network", {
        description: "Please switch to Ganache Local Network (Chain ID: 1337)",
      });
    }
  }, [isConnected, isCorrectNetwork]);

  const {
    data: deploymentFeeRaw,
    isLoading: isFeeLoading,
    error: feeError,
  } = useReadContract({
    ...factoryContract,
    functionName: "deploymentFee",
    query: {
      enabled: isConnected && isCorrectNetwork && !!factoryContract.address,
    },
  });

  // explicitly cast
  const deploymentFee = deploymentFeeRaw as bigint | undefined;

  // Send the transaction using writeContract with callbacks
  const { writeContract } = useWriteContract();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<CreateCollectionFormData>({
    resolver: zodResolver(createCollectionSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      categories: [],
      banner: undefined,
    },
  });

  const bannerFile = watch("banner");
  const categoriesValue = watch("categories");

  const uploadToPinataV2 = async (file: File, metadata: any) => {
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const uuid = uuidv4();

    const wrappedData = {
      uuid: uuid,
      timestamp: new Date().toISOString(),
      filename: file.name,
      mimetype: file.type,
      size: file.size,
      data: base64,
      metadata: metadata,
    };

    const jsonBlob = new Blob([JSON.stringify(wrappedData)], {
      type: "application/json",
    });
    const jsonFile = new File([jsonBlob], `${metadata.name}_${uuid}.json`);

    const formData = new FormData();

    // Add file
    formData.append("file", jsonFile);

    // Add required fields matching Pinata V3 API
    formData.append("network", "public");
    formData.append("name", metadata.name);

    // Add keyvalues as JSON string
    if (metadata.keyvalues) {
      formData.append(
        "keyvalues",
        JSON.stringify({
          ...metadata.keyvalues,
          file_id: uuid,
          original_filename: file.name,
          original_mimetype: file.type,
        })
      );
    }

    try {
      const response = await fetch("https://uploads.pinata.cloud/v3/files", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`,
          // Don't set Content-Type manually - browser will set it with boundary for multipart/form-data
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Pinata API error:", errorText);
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log("Pinata V3 upload response:", result);

      return {
        IpfsHash: result.data.cid,
        PinSize: result.data.size,
        Timestamp: result.data.created_at,
      };
    } catch (error) {
      console.error("Pinata V3 upload error:", error);
      throw error;
    }
  };

  const onSubmit = async (data: CreateCollectionFormData) => {
    try {
      setIsSubmitting(true);

      // 1. Validation: Check wallet connection
      if (!isConnected || !address) {
        toast.error("Wallet Connection Required", {
          description: "Please connect your wallet to create a collection",
        });
        return;
      }

      // 2. Validation: Check network
      if (!isCorrectNetwork) {
        toast.error("Wrong Network", {
          description:
            "Please switch to Ganache Local Network (Chain ID: 1337)",
        });
        return;
      }

      // 3. Validation: Check contract configuration
      if (!factoryContract.address) {
        toast.error("Configuration Error", {
          description: "Factory contract address not configured",
        });
        return;
      }

      // 4. Validation: Check deployment fee
      if (!deploymentFee) {
        toast.error("Unable to fetch deployment fee", {
          description: "Please refresh the page and try again",
        });
        return;
      }

      // 5. Upload banner image to Pinata (if provided)
      let bannerIPFSUrl = "";
      if (data.banner) {
        try {
          toast.info("Uploading image to IPFS...", {
            description: "This may take a few seconds",
          });

          // Prepare keyvalues with categories as individual keys
          const categoryKeyValues: Record<string, string> = {};
          data.categories.forEach((cat, index) => {
            categoryKeyValues[`category_${index + 1}`] = cat;
          });

          const uploadResult = await uploadToPinataV2(data.banner, {
            name: `${slugName(data.name)}_banner`,
            keyvalues: {
              collection_name: slugName(data.name),
              ...categoryKeyValues,
              creator: address,
              created_at: new Date().toISOString(),
            },
          });
          console.log("Pinata upload result:", uploadResult);
          bannerIPFSUrl = `${process.env.NEXT_PUBLIC_URL_IMAGE}/${uploadResult.IpfsHash}`;
          toast.success("Image uploaded successfully!");
        } catch (uploadError) {
          console.error("Pinata upload error:", uploadError);
          toast.error("Failed to upload image", {
            description: "Please check your Pinata configuration",
          });
          return;
        }
      }

      // 6. Prepare smart contract parameters from form data
      const collectionParams = {
        name: data.name,
        symbol: slugName(data.name),
        baseURI: `${process.env.NEXT_PUBLIC_URL_IMAGE}/` || "",
        avatarCollection: bannerIPFSUrl,
        maxSupply: 1000n,
        description: `${data.categories.join(", ")} Collection - ${data.name}`,
      };

      console.log("Collection parameters from form:", collectionParams);

      // 7. Execute smart contract transaction
      toast.info("Creating collection on blockchain...", {
        description: "Please confirm the transaction in your wallet",
      });

      try {
        // Call writeContract - returns transaction hash (not a promise)
        console.log("Writing contract with form data:", collectionParams);

        writeContract(
          {
            ...factoryContract,
            functionName: "createCollection",
            args: [collectionParams],
            value: deploymentFee,
          },
          {
            onSuccess: async (txHash) => {
              console.log("Transaction hash:", txHash);

              toast.info("Transaction submitted. Waiting for confirmation...");

              try {
                // Wait for transaction receipt
                const receipt = await waitForTransactionReceipt(wagmiConfig, {
                  hash: txHash,
                });

                console.log("📜 Transaction Receipt:", receipt);

                // Parse event logs to get collection information
                let collectionAddress: string | null = null;
                let collectionName = "";
                let collectionSymbol = "";
                let maxSupply = "";

                // Try to parse event logs
                for (const log of receipt.logs) {
                  try {
                    const decoded = decodeEventLog({
                      abi: factoryContract.abi,
                      data: log.data,
                      topics: log.topics,
                    });

                    if (decoded.eventName === "CollectionCreated") {
                      console.log("🎨 CollectionCreated Event:", decoded);

                      // Extract data from event
                      const args = decoded.args as any;
                      collectionAddress = args.collection || args[0];
                      collectionName = args.name || args[2];
                      collectionSymbol = args.symbol || args[3];
                      maxSupply =
                        args.maxSupply?.toString() || args[4]?.toString() || "";

                      break;
                    }
                  } catch {
                    // Skip non-matching logs
                    continue;
                  }
                }

                if (collectionAddress) {
                  // Display success with all information
                  toast.success("Collection Created Successfully! 🎉", {
                    description: (
                      <div className="space-y-1">
                        <p>
                          <strong>Name:</strong> {collectionName}
                        </p>
                        <p>
                          <strong>Symbol:</strong> {collectionSymbol}
                        </p>
                        <p>
                          <strong>Max Supply:</strong> {maxSupply}
                        </p>
                        <p>
                          <strong>Address:</strong>{" "}
                          {collectionAddress.slice(0, 6)}...
                          {collectionAddress.slice(-4)}
                        </p>
                        <p>
                          <strong>Creator:</strong> {address?.slice(0, 6)}...
                          {address?.slice(-4)}
                        </p>
                      </div>
                    ),
                    duration: 10000, // Show for 10 seconds
                  });

                  console.log("✅ Collection Details:", {
                    address: collectionAddress,
                    name: collectionName,
                    symbol: collectionSymbol,
                    maxSupply: maxSupply,
                    creator: address,
                    transactionHash: txHash,
                    blockNumber: receipt.blockNumber,
                  });

                  // Set success state
                  setIsSuccess(true);

                  // Redirect after delay
                  setTimeout(() => {
                    router.push("/profile/collections");
                  }, 1500);
                } else {
                  toast.warning(
                    "Transaction confirmed but no CollectionCreated event found",
                    {
                      description:
                        "The collection may still have been created. Please check the transaction.",
                    }
                  );
                }
              } catch (receiptError) {
                console.error("Error getting receipt:", receiptError);
                toast.error("Failed to get transaction receipt", {
                  description:
                    receiptError instanceof Error
                      ? receiptError.message
                      : "Please check the transaction manually",
                });
              } finally {
                setIsSubmitting(false);
              }
            },
            onError: (error) => {
              console.error("Transaction error:", error);

              let errorMessage = "Failed to create collection";
              if (error.message.includes("User rejected")) {
                errorMessage = "Transaction was rejected by user";
              } else if (error.message.includes("insufficient funds")) {
                errorMessage = "Insufficient funds for gas + deployment fee";
              } else if (error.message) {
                errorMessage = error.message;
              }

              toast.error("Transaction failed", {
                description: errorMessage,
              });

              setIsSubmitting(false);
            },
          }
        );

        // Return early since we're using callbacks
        return;
      } catch (contractError) {
        console.error("Smart contract error:", contractError);

        // More detailed error handling
        let errorMessage = "Failed to create collection on blockchain";

        if (contractError instanceof Error) {
          if (contractError.message.includes("User rejected")) {
            errorMessage = "Transaction was rejected by user";
          } else if (contractError.message.includes("insufficient funds")) {
            errorMessage = "Insufficient funds for gas + deployment fee";
          } else {
            errorMessage = contractError.message;
          }
        }

        toast.error("Transaction failed", {
          description: errorMessage,
        });

        return { success: false, error: errorMessage };
      }
    } catch (error) {
      console.error("Error creating collection:", error);
      toast.error("Failed to create collection", {
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });

      return { success: false, error };
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <Card className="max-w-3xl mx-auto border-2 rounded-2xl shadow-xl">
      <CardHeader className="space-y-2 pb-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <CardTitle className="text-3xl font-bold flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            Create New Collection
          </CardTitle>
          <CardDescription className="text-base mt-2">
            Start your own NFT collection by filling out the details below.
          </CardDescription>

          {/* Network Warning */}
          {isConnected && !isCorrectNetwork && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg"
            >
              <p className="text-sm text-destructive font-medium">
                ⚠️ Wrong Network Detected
              </p>
              <p className="text-xs text-destructive/80 mt-1">
                Please switch to Hardhat Local Network (Chain ID: 1337) in your
                wallet. Current chain: {chain?.name || "Unknown"} (ID:{" "}
                {chain?.id || "N/A"})
              </p>
            </motion.div>
          )}

          {/* Contract Not Found Warning */}
          {isConnected && isCorrectNetwork && feeError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg"
            >
              <p className="text-sm text-destructive font-medium">
                ⚠️ Contract Not Found
              </p>
              <p className="text-xs text-destructive/80 mt-1">
                The factory contract is not deployed at{" "}
                {factoryContract.address}. Please make sure your Hardhat node is
                running and contracts are deployed.
              </p>
            </motion.div>
          )}
        </motion.div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Collection Name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            <Label htmlFor="name" className="text-base font-semibold">
              Collection Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              placeholder="e.g., CyberPunks Elite"
              className={`h-12 rounded-xl border-2 transition-all duration-200 ${
                errors.name
                  ? "border-destructive"
                  : "hover:border-primary/50 focus:border-primary"
              }`}
              {...register("name")}
              disabled={isSubmitting}
            />
            <AnimatePresence>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-destructive"
                >
                  {errors.name.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Category Checkbox Group */}
          <CategoryCheckboxGroup
            value={categoriesValue || []}
            onChange={(value) =>
              setValue("categories", value, { shouldValidate: true })
            }
            error={errors.categories?.message}
            disabled={isSubmitting}
            maxSelections={3}
          />

          {/* Banner Upload */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">
              Banner Image{" "}
              <span className="text-muted-foreground text-sm font-normal">
                (Optional)
              </span>
            </Label>
            <BannerUpload
              value={bannerFile || null}
              onChange={(file) =>
                setValue("banner", file, { shouldValidate: true })
              }
              error={errors.banner?.message as string}
              disabled={isSubmitting}
            />
          </div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="pt-4"
          >
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              disabled={!isValid || isSubmitting || isSuccess}
            >
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Collection Created!</span>
                  </motion.div>
                ) : isSubmitting ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Creating Collection...</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="h-5 w-5" />
                    <span>Create Collection</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>

          {/* Helper Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-muted-foreground text-center"
          >
            By creating a collection, you agree to our{" "}
            <a href="/terms" className="underline hover:text-primary">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="underline hover:text-primary">
              Privacy Policy
            </a>
            .
          </motion.p>
        </form>
      </CardContent>
    </Card>
  );
}
