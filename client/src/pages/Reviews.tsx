import { useAllReviews } from "@/hooks/use-reviews";
import { Star, MessageSquare } from "lucide-react";
import { format } from "date-fns";
import { Link } from "wouter";

export default function Reviews() {
  const { data: reviews, isLoading } = useAllReviews();

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Wall of Love</h1>
        <p className="text-lg text-muted-foreground">
          See what our community has to say about Pixel Studio products.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-card h-40 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : reviews?.length === 0 ? (
        <div className="py-20 text-center bg-card rounded-3xl border border-border/50">
          <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-bold mb-2">No reviews yet</h3>
          <p className="text-muted-foreground">Check back later when users have left feedback.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {reviews?.map(review => (
            <div key={review.id} className="bg-card border border-border/50 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-rainbow text-white flex items-center justify-center font-bold text-lg shadow-inner">
                    {review.user.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-lg">{review.user.username}</p>
                    <p className="text-sm text-muted-foreground">
                      Reviewed <Link href={`/product/${review.productId}`} className="font-medium text-foreground hover:text-primary transition-colors">{review.product.name}</Link>
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className={`w-4 h-4 ${star <= review.rating ? "fill-orange-400 text-orange-400" : "text-muted"}`} />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">
                    {review.createdAt ? format(new Date(review.createdAt), 'MMM d, yyyy') : 'Recently'}
                  </span>
                </div>
              </div>
              <p className="text-lg text-foreground/90 leading-relaxed italic">"{review.text}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
