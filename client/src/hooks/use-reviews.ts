import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertReview } from "@shared/schema";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw new Error(`Validation failed for ${label}`);
  }
  return result.data;
}

export function useAllReviews() {
  return useQuery({
    queryKey: [api.reviews.listAll.path],
    queryFn: async () => {
      const res = await fetch(api.reviews.listAll.path);
      if (!res.ok) throw new Error("Failed to fetch reviews");
      const data = await res.json();
      return parseWithLogging(api.reviews.listAll.responses[200], data, "reviews.listAll");
    }
  });
}

export function useProductReviews(productId: number | null) {
  return useQuery({
    queryKey: [api.reviews.listByProduct.path, productId],
    queryFn: async () => {
      if (!productId) return [];
      const url = buildUrl(api.reviews.listByProduct.path, { id: productId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch reviews");
      const data = await res.json();
      return parseWithLogging(api.reviews.listByProduct.responses[200], data, "reviews.listByProduct");
    },
    enabled: productId !== null,
  });
}

export function useCreateReview(productId: number) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (review: InsertReview) => {
      const url = buildUrl(api.reviews.create.path, { id: productId });
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review),
        credentials: "include"
      });
      if (!res.ok) {
        if (res.status === 401) throw new Error("Please log in to leave a review");
        throw new Error("Failed to submit review");
      }
      const data = await res.json();
      return parseWithLogging(api.reviews.create.responses[201], data, "reviews.create");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.reviews.listByProduct.path, productId] });
      queryClient.invalidateQueries({ queryKey: [api.reviews.listAll.path] });
      toast({ title: "Review submitted", description: "Thank you for your feedback!" });
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  });
}
