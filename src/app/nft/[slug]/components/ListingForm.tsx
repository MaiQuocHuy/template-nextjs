/**
 * ListingForm Component
 * Form for listing NFT on marketplace with price, duration, and listing toggle
 */

"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tag, Clock, Info, Loader2, AlertCircle } from "lucide-react";

export interface ListingFormData {
  price: string;
  duration: string;
  listed: boolean;
}

interface ListingFormProps {
  isWalletConnected: boolean;
  isLoading: boolean;
  onSubmit: (data: ListingFormData) => void;
}

const DURATION_OPTIONS = [
  { value: "1", label: "1 day" },
  { value: "3", label: "3 days" },
  { value: "7", label: "7 days" },
  { value: "14", label: "14 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "3 months" },
];

export function ListingForm({
  isWalletConnected,
  isLoading,
  onSubmit,
}: ListingFormProps) {
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("7");
  const [isListed, setIsListed] = useState(true);
  const [errors, setErrors] = useState<{ price?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { price?: string } = {};

    if (!price || price.trim() === "") {
      newErrors.price = "Price is required";
    } else if (isNaN(parseFloat(price)) || parseFloat(price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      price,
      duration,
      listed: isListed,
    });
  };

  const isFormValid = price && parseFloat(price) > 0 && isWalletConnected;

  return (
    <Card className="border-2 shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Tag className="h-6 w-6 text-primary" />
          List NFT for Sale
        </CardTitle>
        <CardDescription className="text-base">
          Set your price and listing duration to sell your NFT on the
          marketplace
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Wallet Connection Warning */}
          {!isWalletConnected && (
            <div className="rounded-lg border border-amber-500/50 bg-amber-50 p-4 dark:bg-amber-950/20">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                    Wallet Not Connected
                  </p>
                  <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">
                    Please connect your wallet to list this NFT for sale
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Price Input */}
          <div className="space-y-2">
            <Label
              htmlFor="price"
              className="flex items-center gap-2 text-base font-semibold"
            >
              <Tag className="h-4 w-4" />
              Price (ETH)
            </Label>
            <div className="relative">
              <Input
                id="price"
                type="number"
                step="0.001"
                min="0"
                placeholder="0.00"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (errors.price) {
                    setErrors((prev) => ({ ...prev, price: undefined }));
                  }
                }}
                disabled={!isWalletConnected || isLoading}
                className={`h-12 text-lg font-semibold ${
                  errors.price
                    ? "border-red-500 focus-visible:ring-red-500"
                    : ""
                }`}
              />
              <Badge
                variant="secondary"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              >
                ETH
              </Badge>
            </div>
            {errors.price && (
              <p className="text-sm text-red-600 dark:text-red-400">
                {errors.price}
              </p>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Set the price you want to sell your NFT for
            </p>
          </div>

          {/* Duration Select */}
          <div className="space-y-2">
            <Label
              htmlFor="duration"
              className="flex items-center gap-2 text-base font-semibold"
            >
              <Clock className="h-4 w-4" />
              Listing Duration
            </Label>
            <Select
              value={duration}
              onValueChange={setDuration}
              disabled={!isWalletConnected || isLoading}
            >
              <SelectTrigger id="duration" className="h-12 text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DURATION_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="text-base"
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Your listing will expire after this duration
            </p>
          </div>

          {/* List Toggle */}
          <div className="flex items-center justify-between rounded-lg border bg-gradient-to-br from-gray-50 to-gray-100 p-4 dark:from-gray-800/50 dark:to-gray-900/50">
            <div className="space-y-0.5">
              <Label htmlFor="list-toggle" className="text-base font-semibold">
                List for Sale
              </Label>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Make this NFT available for purchase
              </p>
            </div>
            <Switch
              id="list-toggle"
              checked={isListed}
              onCheckedChange={setIsListed}
              disabled={!isWalletConnected || isLoading}
            />
          </div>

          {/* Gas Fee Notice */}
          <div className="rounded-lg border border-blue-500/30 bg-blue-50/50 p-4 dark:bg-blue-950/20">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 flex-shrink-0 text-blue-600 dark:text-blue-400" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Transaction Fees
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  You&apos;ll need to pay gas fees to list this NFT. The
                  transaction will be processed on the blockchain and may take a
                  few moments.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="h-12 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-base font-semibold text-white shadow-lg transition-all hover:shadow-xl disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Listing NFT...
              </>
            ) : (
              <>
                <Tag className="mr-2 h-5 w-5" />
                Confirm Listing
              </>
            )}
          </Button>

          {/* Estimated Earnings */}
          {price && parseFloat(price) > 0 && (
            <div className="rounded-lg border-2 border-dashed border-primary/30 bg-gradient-to-br from-indigo-50 to-purple-50 p-4 dark:from-indigo-950/20 dark:to-purple-950/20">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  You will receive
                </p>
                <div className="text-right">
                  <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {(parseFloat(price) * 0.975).toFixed(3)} ETH
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    (2.5% marketplace fee)
                  </p>
                </div>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
