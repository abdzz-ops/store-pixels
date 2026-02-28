import { motion } from "framer-motion";
import { Link } from "wouter";
// Added missing icons: ShoppingCart, MessageSquare, Palette
import { ArrowRight, Star, Shield, Zap, ShoppingCart, MessageSquare, Palette } from "lucide-react";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const featuredProducts = products?.slice(0, 3) || [];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-4"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-display font-black tracking-tight mb-8 leading-[0.9] uppercase">
            ENHANCE YOUR ONLINE <br/>
            EXPERIENCE WITH <br/>
            <span className="bg-primary text-black px-4 inline-block mt-2">PIXEL STUDIO</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto font-medium">
            At Pixel Studio, we understand how important customer satisfaction is. 
            That's why we are committed to delivering top-quality goods. 
            Thank you for supporting us!
          </p>

          <div className="max-w-2xl mx-auto mb-12 relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <div className="w-5 h-5 border-2 border-muted-foreground/50 rounded-sm" />
            </div>
            <input 
              type="text" 
              placeholder="Search for products..." 
              className="w-full bg-transparent border border-white/10 py-6 pl-14 pr-6 text-xl focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/products" className="px-10 py-4 bg-primary text-white font-black text-xl flex items-center gap-3 hover:bg-accent transition-colors uppercase italic">
              OUR PRODUCTS <ShoppingCart className="w-6 h-6" />
            </Link>
            <Link href="/reviews" className="px-10 py-4 bg-white/5 border border-white/10 text-white font-black text-xl flex items-center gap-3 hover:bg-white/10 transition-colors uppercase italic">
              OUR REVIEWS <Star className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Services/Features */}
      <section className="py-20 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "INSTANT DELIVERY", desc: "We provide instant delivery for all of our products to ensure the best experience.", icon: Zap },
            { title: "SECURE PAYMENTS", desc: "We use the latest technology to ensure that your payments are secure.", icon: Shield },
            { title: "24/7 SUPPORT", desc: "Our support team is available 24/7 to help you with any questions.", icon: MessageSquare },
            { title: "HUGE SELECTION", desc: "We offer a huge selection of products to ensure you find exactly what you need.", icon: Palette },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-[#080808] border border-white/5 flex flex-col items-start gap-4"
            >
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black uppercase italic">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 border-t border-white/5">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <p className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">New Products in Stock!</p>
            <h2 className="text-5xl font-display font-black uppercase mb-4 italic">OUR FEATURED PRODUCTS</h2>
            <p className="text-muted-foreground text-lg">Explore our exclusive products and find the perfect fit for you!</p>
          </div>
          <Link href="/products" className="hidden sm:flex items-center gap-2 font-bold text-primary hover:text-accent transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-secondary/50 rounded-3xl h-[400px] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center sm:hidden">
          <Link href="/products" className="inline-flex items-center gap-2 font-bold text-primary px-6 py-3 rounded-xl bg-primary/10">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}