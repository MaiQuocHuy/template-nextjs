/**
 * AttributesField Component
 * Dynamic add/remove key-value pairs for NFT attributes
 */

"use client";

import { Plus, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { UseFormRegister } from "react-hook-form";

interface Attribute {
  trait_type: string;
  value: string;
}

interface FormData {
  [key: string]: unknown;
}

interface AttributesFieldProps {
  attributes: Attribute[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors?: any;
}

export function AttributesField({
  attributes,
  onAdd,
  onRemove,
  register,
  errors,
}: AttributesFieldProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <Label className="text-base font-semibold">Attributes</Label>
          <p className="text-sm text-muted-foreground">
            Add properties that describe your NFT
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onAdd}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Attribute
        </Button>
      </div>

      {attributes.length === 0 ? (
        <Card className="border-2 border-dashed p-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 dark:from-indigo-950 dark:via-purple-950 dark:to-pink-950">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
          </div>
          <p className="mb-2 font-semibold">No attributes yet</p>
          <p className="mb-4 text-sm text-muted-foreground">
            Add custom traits to make your NFT unique
          </p>
          <Button type="button" variant="outline" onClick={onAdd} size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add First Attribute
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {attributes.map((_, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-sm font-bold text-white">
                  {index + 1}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <Label
                      htmlFor={`attributes.${index}.trait_type`}
                      className="text-xs"
                    >
                      Trait Type
                    </Label>
                    <Input
                      id={`attributes.${index}.trait_type`}
                      placeholder="e.g., Background, Eyes, Hat"
                      {...register(`attributes.${index}.trait_type`)}
                      className={
                        errors?.attributes?.[index]?.trait_type
                          ? "border-destructive"
                          : ""
                      }
                    />
                    {errors?.attributes?.[index]?.trait_type && (
                      <p className="mt-1 text-xs text-destructive">
                        {
                          errors.attributes[index]?.trait_type
                            ?.message as string
                        }
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor={`attributes.${index}.value`}
                      className="text-xs"
                    >
                      Value
                    </Label>
                    <Input
                      id={`attributes.${index}.value`}
                      placeholder="e.g., Blue, Rare, Golden"
                      {...register(`attributes.${index}.value`)}
                      className={
                        errors?.attributes?.[index]?.value
                          ? "border-destructive"
                          : ""
                      }
                    />
                    {errors?.attributes?.[index]?.value && (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.attributes[index]?.value?.message as string}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => onRemove(index)}
                  className="mt-6 flex-shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
