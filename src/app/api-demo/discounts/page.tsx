"use client";

import {
  useDiscounts,
  useDiscount,
  useCreateDiscount,
  useUpdateDiscount,
  useDeleteDiscount,
} from "@/lib/api/discounts/discounts.queries";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Plus, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

export default function DiscountsDemo() {
  const { data: session, status } = useSession();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    code: "",
    discountPercent: "",
    description: "",
    type: "GENERAL" as "GENERAL" | "REFERRAL",
    isActive: true,
  });

  // Fetch discounts with pagination (requires authentication)
  const {
    data: discounts,
    isLoading,
    error,
  } = useDiscounts({ page, size: 5 }, { enabled: status === "authenticated" });

  // Fetch single discount
  const { data: discount, isLoading: discountLoading } = useDiscount(
    selectedId!,
    {
      enabled: !!selectedId && status === "authenticated",
    }
  );

  // Mutations
  const createMutation = useCreateDiscount();
  const updateMutation = useUpdateDiscount();
  const deleteMutation = useDeleteDiscount();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({
        code: formData.code,
        discountPercent: parseFloat(formData.discountPercent),
        description: formData.description,
        type: formData.type,
        isActive: formData.isActive,
      });
      toast.success("Discount created successfully");
      setShowCreateForm(false);
      setFormData({
        code: "",
        discountPercent: "",
        description: "",
        type: "GENERAL",
        isActive: true,
      });
    } catch (error) {
      toast.error("Failed to create discount");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this discount?")) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success("Discount deleted");
        if (selectedId === id) setSelectedId(null);
      } catch (error) {
        toast.error("Failed to delete discount");
      }
    }
  };

  if (status === "loading") {
    return (
      <div className="container mx-auto p-6">
        <Skeleton className="h-8 w-64 mb-4" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="container mx-auto p-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>
              Please login to access the Discounts API
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => (window.location.href = "/login")}>
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Discounts API Demo</h1>
        <p className="text-muted-foreground">
          🔒 Authenticated API - Bearer token automatically added by interceptor
        </p>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Create New Discount</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <Label htmlFor="code">Code</Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="discountPercent">Discount Percent</Label>
                <Input
                  id="discountPercent"
                  type="number"
                  step="0.01"
                  value={formData.discountPercent}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      discountPercent: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Creating..." : "Create"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Discounts List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Discounts</CardTitle>
                <CardDescription>
                  GET /api/discounts?page={page}&size=5
                </CardDescription>
              </div>
              <Button
                size="sm"
                onClick={() => setShowCreateForm(!showCreateForm)}
              >
                <Plus className="h-4 w-4 mr-1" />
                New
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : error ? (
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-4 w-4" />
                <p>Error: {error.message}</p>
              </div>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {discounts?.data?.content?.map((disc) => (
                    <div
                      key={disc.id}
                      className={`p-3 rounded-lg border cursor-pointer hover:bg-accent ${
                        selectedId === disc.id ? "bg-accent" : ""
                      }`}
                      onClick={() => setSelectedId(disc.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{disc.code}</p>
                          <p className="text-sm text-muted-foreground">
                            {disc.discountPercent}% off
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(disc.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={discounts?.data?.page?.first}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {(discounts?.data?.page?.number ?? 0) + 1} of{" "}
                    {discounts?.data?.page?.totalPages ?? 1}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={discounts?.data?.page?.last}
                  >
                    Next
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Discount Details */}
        <Card>
          <CardHeader>
            <CardTitle>Discount Details</CardTitle>
            <CardDescription>
              {selectedId
                ? `GET /api/discounts/${selectedId}`
                : "Select a discount"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!selectedId ? (
              <p className="text-muted-foreground text-center py-8">
                👈 Select a discount to view details
              </p>
            ) : discountLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : discount ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Code
                  </label>
                  <p className="text-lg font-semibold">{discount.data.code}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Discount
                  </label>
                  <p className="text-2xl font-bold text-green-600">
                    {discount.data.discountPercent}%
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Description
                  </label>
                  <p className="text-sm">
                    {discount.data.description || "No description"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Type
                  </label>
                  <p className="text-sm">{discount.data.type}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Status
                  </label>
                  <p className="text-sm">
                    {discount.data.isActive ? (
                      <span className="text-green-600">✓ Active</span>
                    ) : (
                      <span className="text-gray-500">✗ Inactive</span>
                    )}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Usage
                  </label>
                  <p className="text-sm">
                    {discount.data.currentUsageCount} /{" "}
                    {discount.data.usageLimit || "∞"}
                  </p>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>

      {/* API Info */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>API Implementation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Query & Mutation Hooks:</h3>
            <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto">
              {`const { data } = useDiscounts({ page, limit });
const createMutation = useCreateDiscount();
await createMutation.mutateAsync(data);`}
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Authentication:</h3>
            <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto">
              {`Authorization: Bearer ${session?.accessToken?.substring(
                0,
                20
              )}...`}
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Features:</h3>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>✅ Bearer token automatically added by interceptor</li>
              <li>✅ Pagination with page/limit params</li>
              <li>✅ Optimistic updates on mutations</li>
              <li>✅ Automatic cache invalidation</li>
              <li>✅ TypeScript type safety</li>
              <li>✅ Error handling with toast notifications</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
