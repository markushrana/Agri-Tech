import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sprout, Store, ShieldCheck, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative px-6 py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium border border-primary/20 animate-pulse-slow">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              New Marketplace Now Live
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
              Direct From <span className="text-primary">Farm</span> <br />
              To Your <span className="text-secondary">Store</span>.
            </h1>
            <p className="text-lg text-foreground/70 max-w-xl leading-relaxed">
              Skip the middlemen and connect directly with local farmers. Get fresher produce, better prices, and transparent sourcing in one seamless platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/market" className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                Browse Marketplace
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/farmers" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-foreground border border-border rounded-2xl font-bold hover:bg-accent transition-all">
                Selling as a Farmer?
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-foreground/60">Verified Farmers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-secondary">200+</p>
                <p className="text-sm text-foreground/60">Active Retailers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">15min</p>
                <p className="text-sm text-foreground/60">Quick Setup</p>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl group">
            <Image
              src="/images/hero.png"
              alt="Agri Tech Hero"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 p-6 glass rounded-2xl border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                  <TrendingUp className="text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">Freshness Guaranteed</p>
                  <p className="text-white/80 text-sm">Harvested today, delivered tomorrow.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-24 px-6 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">Why AgriConnect?</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">We're reimagining the agricultural supply chain by empowering both ends of the market.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="group p-8 rounded-3xl bg-accent/50 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all border border-transparent hover:border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sprout className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Farmers</h3>
              <p className="text-foreground/60 leading-relaxed">
                List your produce at your own prices. Reach more buyers and get paid faster through our secure escrow system.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-accent/50 hover:bg-white hover:shadow-2xl hover:shadow-secondary/5 transition-all border border-transparent hover:border-border">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Store className="text-secondary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Retailers</h3>
              <p className="text-foreground/60 leading-relaxed">
                Source directly from the farm. Ensure traceability, quality, and competitive pricing for your customers.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-accent/50 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all border border-transparent hover:border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Trust & Safety</h3>
              <p className="text-foreground/60 leading-relaxed">
                Every user is verified. Our integrated dispute resolution ensures fair trade for everyone involved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-foreground text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl">
                <LeafIcon className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">AgriConnect</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Empowering the backbone of our economy through fair and transparent trade.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/10 text-center text-white/40 text-sm">
          &copy; 2026 AgriConnect. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}
