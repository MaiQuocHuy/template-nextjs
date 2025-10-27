/**
 * MintNFTForm Component
 * Form component for NFT minting
 * Client component with optimized form handling
 */

"use client";

import { memo, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ImageUpload } from "@/app/nft/mint/components/molecules/ImageUpload";
import { Collection } from "@/lib/types/collections";

// Validation Schema
const nftFormSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is required")
      .max(100, "Name must be less than 100 characters"),
    description: z
      .string()
      .max(1000, "Description must be less than 1000 characters")
      .optional(),
    image: z.string().min(1, "Image is required"),
    collectionId: z.string().min(1, "Please select a collection"),
    listForSale: z.boolean(),
    price: z.string(),
    royalty: z
      .number()
      .min(0, { message: "Royalty must be at least 0" })
      .max(1000, { message: "Royalty cannot exceed 1000" })
      .int({ message: "Royalty must be a whole number" }),
  })
  .refine(
    (data) => {
      if (data.listForSale) {
        if (!data.price) return false;
        const num = parseFloat(data.price);
        return !isNaN(num) && num > 0;
      }
      return true;
    },
    {
      message: "Price is required when listing for sale",
      path: ["price"],
    }
  );

export type NFTFormData = z.infer<typeof nftFormSchema>;

export interface NFTPreviewData extends NFTFormData {
  imageFile?: File | null;
}

interface MintNFTFormProps {
  collections: Collection[];
  isLoadingCollections: boolean;
  onSubmit: (data: NFTFormData) => void;
  isProcessing: boolean;
  children?: React.ReactNode;
  onFormChange: (data: NFTFormData, file: File | null) => void;
  setListingPrice?: (price: string) => void;
}

function MintNFTFormComponent({
  collections,
  isLoadingCollections,
  onSubmit,
  isProcessing,
  children,
  onFormChange,
}: MintNFTFormProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectKey, setSelectKey] = useState(0);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<NFTFormData>({
    resolver: zodResolver(nftFormSchema),
    defaultValues: {
      name: "",
      description: "",
      image: "",
      collectionId: "",
      listForSale: false,
      price: "",
      royalty: 0,
    },
    mode: "onChange",
  });

  const watchedValues = watch();
  const watchListForSale = watch("listForSale");
  const watchCollectionId = watch("collectionId");

  const handleFormSubmit = (data: NFTFormData) => {
    onSubmit(data);
    resetForm();
  };

  // Reset form handler
  const resetForm = () => {
    setImageFile(null);
    setSelectKey((prev) => prev + 1); // Force Select to re-render
    reset();
  };

  useEffect(() => {
    const subscription = watch((value) => {
      onFormChange(value as NFTFormData, imageFile);
    });
    return () => subscription.unsubscribe();
  }, [watch, onFormChange, imageFile]);

  const handleImageChange = (value: string | null, file?: File | null) => {
    setValue("image", value || "");
    const newFile = file || null;
    setImageFile(newFile);
    // Immediately update preview with new file
    onFormChange(
      { ...watchedValues, image: value || "" } as NFTFormData,
      newFile
    );
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              placeholder="e.g., Cosmic Cat #1234"
              {...register("name")}
              className={errors.name ? "border-destructive" : ""}
              disabled={isProcessing}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your NFT..."
              rows={4}
              {...register("description")}
              className={errors.description ? "border-destructive" : ""}
              disabled={isProcessing}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Collection */}
          <div className="space-y-2">
            <Label htmlFor="collectionId">
              Collection <span className="text-destructive">*</span>
            </Label>
            <Select
              key={selectKey}
              value={watchCollectionId}
              onValueChange={(value) => setValue("collectionId", value)}
              disabled={isLoadingCollections || isProcessing}
            >
              <SelectTrigger
                className={errors.collectionId ? "border-destructive" : ""}
              >
                <SelectValue placeholder="Select a collection" />
              </SelectTrigger>
              <SelectContent>
                {collections.map((collection) => (
                  <SelectItem key={collection.id} value={collection.collection}>
                    {collection.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.collectionId && (
              <p className="text-sm text-destructive">
                {errors.collectionId.message}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Image Upload */}
      <Card>
        <CardHeader>
          <CardTitle>
            Image <span className="text-destructive">*</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ImageUpload
            value={watchedValues.image}
            onChange={handleImageChange}
            error={errors.image?.message}
            disabled={isProcessing}
          />
        </CardContent>
      </Card>

      {/* Listing Options */}
      <Card>
        <CardHeader>
          <CardTitle>Listing Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* List for Sale Toggle */}
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label htmlFor="listForSale">List for Sale</Label>
              <p className="text-sm text-muted-foreground">
                Put your NFT on sale immediately after minting
              </p>
            </div>
            <Switch
              id="listForSale"
              checked={watchListForSale}
              onCheckedChange={(checked) => setValue("listForSale", checked)}
              disabled={isProcessing}
            />
          </div>

          {/* Price Input */}
          {watchListForSale && (
            <>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="price">
                  Price (ETH) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="price"
                  type="text"
                  placeholder="0.01"
                  {...register("price")}
                  className={errors.price ? "border-destructive" : ""}
                  disabled={isProcessing}
                />
                {errors.price && (
                  <p className="text-sm text-destructive">
                    {errors.price.message}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Enter the listing price in ETH (e.g., 0.01 for 0.01 ETH)
                </p>
              </div>
            </>
          )}

          <Separator />
          <div className="space-y-2">
            <Label htmlFor="royalty">
              Royalty (0-1000) <span className="text-destructive">*</span>
            </Label>
            <Input
              id="royalty"
              type="number"
              step="1"
              min="0"
              max="1000"
              placeholder="0"
              {...register("royalty", { valueAsNumber: true })}
              className={errors.royalty ? "border-destructive" : ""}
              disabled={isProcessing}
            />
            {errors.royalty && (
              <p className="text-sm text-destructive">
                {errors.royalty.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Enter a value between 0 and 1000 (e.g., 500 = 5% royalty)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button - passed as children */}
      {children}
    </form>
  );
}

export const MintNFTForm = memo(MintNFTFormComponent);
