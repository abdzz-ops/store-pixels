import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShoppingCart, Eye } from "lucide-react";
import type { Product } from "@shared/schema";
import { DiscordDialog } from "./DiscordDialog";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [showDialog, setShowDialog] = useState(false);

  const getStockDisplay = () => {
    if (!product.hasStock) {
      return { text: "Out of Stock", class: "text-destructive", disabled: true };
    }
    if (product.stockCount !== null) {
      return { text: `${product.stockCount} In Stock`, class: "text-white", disabled: false };
    }
    return { text: "In Stock", class: "text-white", disabled: false };
  };

  const stockInfo = getStockDisplay();

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="group relative flex flex-col bg-[#080808] p-0 border border-white/5 hover:border-primary transition-all duration-500 overflow-hidden"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-secondary/30">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop`;
            }}
          />
          {product.hasStock && product.stockCount === null && (
            <div className="absolute top-2 right-2 px-2 py-1 bg-primary text-black text-[10px] font-black uppercase italic">
              Unlimited
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 border-t border-white/5 bg-[#0a0a0a]">
          <h3 className="text-xl font-display font-black text-foreground mb-4 uppercase italic group-hover:text-primary transition-colors">{product.name}</h3>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-primary italic">
                {product.price}€
              </span>
              <span className="text-[10px] text-muted-foreground uppercase font-bold">
                {stockInfo.text}
              </span>
            </div>
            <button
              onClick={() => setShowDialog(true)}
              disabled={stockInfo.disabled}
              className={`
                px-6 py-2 font-black uppercase italic transition-all duration-300
                ${stockInfo.disabled 
                  ? "bg-secondary text-muted-foreground cursor-not-allowed opacity-50" 
                  : "bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-black hover:border-primary"
                }
              `}
            >
              {stockInfo.disabled ? "Sold Out" : "Purchase"}
            </button>
          </div>
        </div>
      </motion.div>

      <DiscordDialog open={showDialog} onOpenChange={setShowDialog} />
    </>
  );
}
