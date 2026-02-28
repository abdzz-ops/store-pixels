import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Palette, LogIn, LogOut, ShieldAlert, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const links = [
    { href: "/products", label: "Products" },
    { href: "/reviews", label: "Reviews" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="font-display font-bold text-2xl tracking-tighter text-white">
                PIXEL STUDIO
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 font-display">
              {links.map(link => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`font-black text-sm transition-colors hover:text-primary uppercase italic ${location === link.href ? "text-primary" : "text-white"}`}
                >
                  {link.label}
                </Link>
              ))}
              <a href="https://discord.gg/Jx6JFKqDS9" target="_blank" rel="noopener noreferrer" className="font-black text-sm text-white hover:text-primary transition-colors uppercase italic">
                Feedback
              </a>
            </nav>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-white font-bold">€</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground rotate-90" />
              </div>
              {user ? (
                <>
                  {user.isAdmin && (
                    <Link href="/admin" className="hidden sm:flex items-center gap-2 text-sm font-black text-orange-500 uppercase italic">
                      Admin
                    </Link>
                  )}
                  <button 
                    onClick={() => logout()}
                    className="text-sm font-black text-white hover:text-primary transition-colors uppercase italic"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link href="/auth" className="text-sm font-black text-white hover:text-primary transition-colors uppercase italic">
                  Login
                </Link>
              )}
              <ShoppingCart className="w-5 h-5 text-white cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border/50 py-12 relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4 inline-flex">
                <div className="w-8 h-8 rounded-lg bg-rainbow flex items-center justify-center text-white">
                  <Palette className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-foreground">
                  Pixel Studio
                </span>
              </Link>
              <p className="text-muted-foreground text-sm max-w-xs mb-4">
                Premium design assets, server icons, and custom branding for your community by Abdz.
              </p>
              <a href="mailto:pixelstudio.art@outlook.com" className="text-sm font-medium text-primary hover:underline">
                pixelstudio.art@outlook.com
              </a>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">Products</Link></li>
                <li><Link href="/reviews" className="text-muted-foreground hover:text-primary transition-colors">Reviews</Link></li>
                <li><a href="https://discord.gg/Jx6JFKqDS9" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#5865F2] transition-colors">Join Discord</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/rules" className="text-muted-foreground hover:text-primary transition-colors">Rules</Link></li>
                <li><Link href="/tos" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/impressum" className="text-muted-foreground hover:text-primary transition-colors">Impressum</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Pixel Studio. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Created by <strong className="text-foreground">Abdz</strong>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
