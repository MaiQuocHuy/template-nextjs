/**
 * Create Collection Page
 * /collections/create
 *
 * Features:
 * - Modern Mintable-style UI
 * - Form validation with Zod
 * - Image upload with drag-and-drop
 * - Auth protection
 * - Smooth animations with Framer Motion
 */

import { Metadata } from "next";
import { CreateCollectionForm } from "./components/CreateCollectionForm";

export const metadata: Metadata = {
  title: "Create Collection | NFT Marketplace",
  description: "Create your own NFT collection",
};

export default function CreateCollectionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <CreateCollectionForm />
      </div>
    </div>
  );
}
