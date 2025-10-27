/**
 * Create Collection Validation Schema
 * Zod schema for validating collection creation form
 */

import { z } from "zod";
import slug from "slug";

// Allowed image types
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];

// Max file size: 5MB
const MAX_FILE_SIZE = 5 * 1024 * 1024;

/**
 * Validation schema for creating a new collection
 */
export const createCollectionSchema = z.object({
  name: z
    .string()
    .min(3, "Collection name must be at least 3 characters")
    .max(50, "Collection name must be less than 50 characters")
    .regex(
      /^[a-zA-Z0-9\s-_]+$/,
      "Collection name can only contain letters, numbers, spaces, hyphens, and underscores"
    ),
  categories: z
    .array(z.string())
    .min(1, "Please select at least 1 category")
    .max(3, "You can select up to 3 categories"),
  banner: z
    .any()
    .optional()
    .refine(
      (file) => {
        if (!file) return true; // Optional field
        return file.size <= MAX_FILE_SIZE;
      },
      {
        message: "Banner image must be less than 5MB",
      }
    )
    .refine(
      (file) => {
        if (!file) return true; // Optional field
        return ACCEPTED_IMAGE_TYPES.includes(file.type);
      },
      {
        message: "Only .jpg, .jpeg, .png, .webp and .gif formats are supported",
      }
    ),
});

export type CreateCollectionFormData = z.infer<typeof createCollectionSchema>;

/**
 * Available collection categories
 */
export const COLLECTION_CATEGORIES = [
  { value: "Art", label: "Art" },
  { value: "Photography", label: "Photography" },
  { value: "Gaming", label: "Gaming" },
  { value: "Music", label: "Music" },
  { value: "Sports", label: "Sports" },
  { value: "Utility", label: "Utility" },
  { value: "Collectibles", label: "Collectibles" },
  { value: "Virtual Worlds", label: "Virtual Worlds" },
] as const;

export const slugName = (name: string) => {
  return slug(name);
};
