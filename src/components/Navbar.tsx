"use client";

import Link from "next/link";
import { Leaf, ShoppingCart, User, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-border/40 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl group-hover:scale-110 transition-transform">
            <Leaf className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Agri<span className="text-primary">Connect</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/market" className="text-sm font-medium hover:text-primary transition-colors">Marketplace</Link>
          <Link href="/farmers" className="text-sm font-medium hover:text-primary transition-colors">For Farmers</Link>
          <Link href="/retailers" className="text-sm font-medium hover:text-primary transition-colors">For Retailers</Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">Our Mission</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-accent rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full border-2 border-white"></span>
          </button>
          <Link 
            href="/login" 
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-medium hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
          >
            <User className="w-4 h-4" />
            Get Started
          </Link>
          <button className="md:hidden p-2 hover:bg-accent rounded-xl transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
