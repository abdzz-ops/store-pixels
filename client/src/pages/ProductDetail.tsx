import { useState } from "react";
import { useParams } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Star, MessageSquare, ArrowLeft, ShoppingCart } from "lucide-react";
import { useProduct } from "@/hooks/use-products";
import { useProductReviews, useCreateReview } from "@/hooks/use-reviews";
import { useAuth } from "@/hooks/use-auth";
import { DiscordDialog } from "@/components/DiscordDialog";
import { Link } from "wouter";
import { format } from "date-fns";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = Number(id);
  const { data: product, isLoading: productLoading } = useProduct(productId);
  const { data: reviews, isLoading: reviewsLoading } = useProductReviews(productId);
  const { mutateAsync: createReview, isPending: isReviewing } = useCreateReview(productId);
  const { user } = useAuth();
  
  const [showDialog, setShowDialog] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  if (productLoading) {
    return <div className="h-[60vh] flex items-center justify-center animate-pulse text-xl text-muted-foreground">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
        <Link href="/products" className="text-primary hover:underline">Return to Products</Link>
      </div>
    );
  }

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    await createReview({ rating, text: reviewText });
    setReviewText("");
    setRating(5);
  };

  const getStockStatus = () => {
    if (!product.hasStock) return "Out of Stock";
    if (product.stockCount !== null) return `${product.stockCount} Available`;
    return "In Stock";
  };

  return (
    <div className="space-y-16">
      <Link href="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden bg-card border border-border/50 shadow-xl"
        >
          {/* landing page product detail showcase */}
          <img 
            src={product.image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564"} 
            alt={product.name} 
            className="w-full h-auto aspect-square object-cover" 
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm font-bold mb-6 w-max">
            {product.size}
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">{product.name}</h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="py-8 border-y border-border/50 my-auto">
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Price</p>
                <p className="text-4xl font-bold text-foreground">{product.price}€</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground font-medium mb-1">Availability</p>
                <p className={`font-bold ${!product.hasStock ? "text-destructive" : "text-green-600 dark:text-green-400"}`}>
                  {getStockStatus()}
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setShowDialog(true)}
              disabled={!product.hasStock}
              className={`
                w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300
                ${!product.hasStock 
                  ? "bg-secondary text-muted-foreground cursor-not-allowed" 
                  : "bg-rainbow text-white shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1"
                }
              `}
            >
              <ShoppingCart className="w-5 h-5" />
              {!product.hasStock ? "Currently Unavailable" : "Purchase Now"}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Reviews Section */}
      <div className="pt-16 border-t border-border/50">
        <h2 className="text-3xl font-display font-bold mb-10">Customer Reviews</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {reviewsLoading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-32 bg-secondary rounded-2xl" />
                <div className="h-32 bg-secondary rounded-2xl" />
              </div>
            ) : reviews?.length === 0 ? (
              <div className="bg-card border border-border/50 p-10 rounded-3xl text-center">
                <MessageSquare className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No reviews yet</h3>
                <p className="text-muted-foreground">Be the first to review this product!</p>
              </div>
            ) : (
              reviews?.map(review => (
                <div key={review.id} className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                        {review.user.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold">{review.user.username}</p>
                        <p className="text-xs text-muted-foreground">{review.createdAt ? format(new Date(review.createdAt), 'MMM d, yyyy') : 'Recently'}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star key={star} className={`w-4 h-4 ${star <= review.rating ? "fill-orange-400 text-orange-400" : "text-muted"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground/90 leading-relaxed">{review.text}</p>
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border border-border/50 p-6 rounded-3xl sticky top-28 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Write a Review</h3>
              {user ? (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="focus:outline-none"
                        >
                          <Star className={`w-8 h-8 transition-colors ${star <= rating ? "fill-orange-400 text-orange-400 hover:fill-orange-500 hover:text-orange-500" : "text-muted hover:text-orange-200"}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Experience</label>
                    <textarea 
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="What did you like about it?"
                      className="w-full p-4 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none h-32"
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isReviewing || !reviewText.trim()}
                    className="w-full py-3 rounded-xl font-bold bg-foreground text-background hover:bg-primary hover:text-white transition-colors disabled:opacity-50"
                  >
                    {isReviewing ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-6">
                  <p className="text-muted-foreground mb-4">You must be logged in to leave a review.</p>
                  <Link href="/auth" className="inline-block w-full py-3 rounded-xl font-bold bg-secondary text-foreground hover:bg-primary hover:text-white transition-colors">
                    Log In
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <DiscordDialog open={showDialog} onOpenChange={setShowDialog} />
    </div>
  );
}
