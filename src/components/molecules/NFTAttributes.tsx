/**
 * NFTAttributes Molecule Component
 * Displays NFT traits and attributes in a grid
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export interface NFTAttribute {
  trait_type: string;
  value: string;
  rarity?: number;
}

interface NFTAttributesProps {
  attributes: NFTAttribute[];
  className?: string;
}

export function NFTAttributes({
  attributes,
  className = "",
}: NFTAttributesProps) {
  if (!attributes || attributes.length === 0) {
    return null;
  }

  return (
    <Card className={`border-2 ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-primary" />
          Attributes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {attributes.map((attr, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg border bg-gradient-to-br from-gray-50 to-gray-100 p-4 transition-all hover:shadow-md dark:from-gray-800/50 dark:to-gray-900/50"
            >
              {/* Rarity indicator */}
              {/* {attr.rarity && (
                <div className="absolute right-2 top-2">
                  <Badge
                    variant="secondary"
                    className="text-xs"
                    style={{
                      background:
                        attr.rarity > 80
                          ? "linear-gradient(to right, #f59e0b, #d97706)"
                          : attr.rarity > 50
                          ? "linear-gradient(to right, #8b5cf6, #7c3aed)"
                          : "linear-gradient(to right, #6366f1, #4f46e5)",
                    }}
                  >
                    {attr.rarity}%
                  </Badge>
                </div>
              )} */}

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  {attr.trait_type}
                </p>
                <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                  {attr.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
