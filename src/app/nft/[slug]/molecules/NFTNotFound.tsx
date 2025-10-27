import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

const NFTNotFound = ({ id }: { id: string }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8 md:px-12">
        <Link href="/marketplace">
          <Button variant="outline" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Marketplace
          </Button>
        </Link>

        <Alert variant="destructive" className="mx-auto max-w-2xl">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle className="text-lg font-semibold">
            NFT Not Found
          </AlertTitle>
          <AlertDescription className="mt-2">
            The NFT with ID{" "}
            <code className="rounded bg-destructive/20 px-2 py-1 font-mono">
              {id}
            </code>{" "}
            could not be found. It may have been removed or the ID is incorrect.
          </AlertDescription>
          <div className="mt-4">
            <Link href="/marketplace">
              <Button variant="outline">Browse Marketplace</Button>
            </Link>
          </div>
        </Alert>
      </div>
    </div>
  );
};

export default NFTNotFound;
