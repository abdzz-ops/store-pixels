import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useCreateProduct } from "@/hooks/use-products";
import { useLocation } from "wouter";
import { ShieldAlert, PlusCircle } from "lucide-react";

export default function Admin() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { mutateAsync: createProduct, isPending } = useCreateProduct();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    size: "",
    price: "",
    hasStock: true,
    stockCount: "",
  });

  if (isLoading) return null;

  if (!user?.isAdmin) {
    setLocation("/");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProduct({
      name: formData.name,
      description: formData.description || null,
      image: formData.image,
      size: formData.size,
      price: formData.price,
      hasStock: formData.hasStock,
      stockCount: formData.stockCount ? parseInt(formData.stockCount) : null,
    });
    setFormData({
      name: "", description: "", image: "", size: "", price: "", hasStock: true, stockCount: ""
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4 border-b border-border/50 pb-6">
        <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage products and store inventory.</p>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-primary" /> Add New Product
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold mb-2">Product Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-xl bg-background border border-border focus:border-primary outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Price (String, e.g. "3.99")</label>
              <input required type="text" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full p-3 rounded-xl bg-background border border-border focus:border-primary outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold mb-2">Description</label>
              <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-3 rounded-xl bg-background border border-border focus:border-primary outline-none h-24 resize-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold mb-2">Image URL</label>
              <input required type="url" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full p-3 rounded-xl bg-background border border-border focus:border-primary outline-none" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Size/Type Label</label>
              <input required type="text" value={formData.size} onChange={e => setFormData({...formData, size: e.target.value})} className="w-full p-3 rounded-xl bg-background border border-border focus:border-primary outline-none" placeholder="e.g. Banner, Icon, Role" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Stock Count (Leave blank for infinite)</label>
              <input type="number" value={formData.stockCount} onChange={e => setFormData({...formData, stockCount: e.target.value})} className="w-full p-3 rounded-xl bg-background border border-border focus:border-primary outline-none" />
            </div>
            <div className="md:col-span-2 flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-border">
              <input type="checkbox" id="hasStock" checked={formData.hasStock} onChange={e => setFormData({...formData, hasStock: e.target.checked})} className="w-5 h-5 rounded accent-primary" />
              <label htmlFor="hasStock" className="font-medium cursor-pointer">Product is available for purchase</label>
            </div>
          </div>
          
          <div className="pt-4">
            <button type="submit" disabled={isPending} className="w-full md:w-auto px-8 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50">
              {isPending ? "Creating..." : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
