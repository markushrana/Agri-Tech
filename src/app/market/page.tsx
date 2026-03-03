"use client";

import Image from "next/image";
import { Search, Filter, MapPin, Star } from "lucide-react";

const PRODUCTS = [
    {
        id: 1,
        name: "Organic Vine-Ripened Tomatoes",
        farmer: "Green Valley Farms",
        price: "$2.50",
        unit: "kg",
        rating: 4.9,
        location: "California, USA",
        image: "/images/tomatoes.png",
        category: "Vegetables"
    },
    {
        id: 2,
        name: "Wildflower Organic Honey",
        farmer: "Golden Hive Apiaries",
        price: "$12.00",
        unit: "jar",
        rating: 5.0,
        location: "Oregon, USA",
        image: "/images/honey.png",
        category: "Pantry"
    }
];

export default function Marketplace() {
    return (
        <main className="min-h-screen pt-32 pb-20 px-6 bg-accent/30">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header & Filter */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold text-foreground">Sourcing Feed</h1>
                        <p className="text-foreground/60">Discover fresh produce directly from local verified farms.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                            <input
                                type="text"
                                placeholder="Search produce or farms..."
                                className="pl-12 pr-6 py-3 bg-white border border-border rounded-2xl w-[300px] focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                            />
                        </div>
                        <button className="p-3 bg-white border border-border rounded-2xl hover:bg-accent transition-colors">
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {["All Produce", "Vegetables", "Fruits", "Grains", "Pantry", "Dairy"].map((cat, i) => (
                        <button
                            key={cat}
                            className={`px-6 py-2.5 rounded-full whitespace-nowrap font-medium transition-all ${i === 0 ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-white text-foreground/60 border border-border hover:border-primary/40 hover:text-primary"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="group bg-white rounded-[2.5rem] p-4 border border-border hover:shadow-2xl hover:shadow-primary/5 transition-all">
                            <div className="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 px-3 py-1 glass rounded-full text-xs font-bold text-primary">
                                    {product.category}
                                </div>
                            </div>

                            <div className="px-4 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors cursor-pointer">{product.name}</h3>
                                        <p className="text-sm text-foreground/50 flex items-center gap-1 mt-1">
                                            by <span className="font-semibold text-foreground/80 hover:underline cursor-pointer">{product.farmer}</span>
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1 text-sm font-bold bg-secondary/10 text-secondary px-2 py-1 rounded-lg">
                                        <Star className="w-3.5 h-3.5 fill-current" />
                                        {product.rating}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-foreground/50">
                                    <MapPin className="w-4 h-4" />
                                    {product.location}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-border/60">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-black text-foreground">{product.price}</span>
                                        <span className="text-sm text-foreground/40">/{product.unit}</span>
                                    </div>
                                    <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all active:scale-95">
                                        Order Direct
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Mock Requirement Card */}
                    <div className="bg-primary/5 rounded-[2.5rem] p-8 border border-dashed border-primary/30 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                            <Search className="text-primary w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">Can't find what you need?</h3>
                        <p className="text-foreground/60 text-sm">Post a requirement and let farmers come to you.</p>
                        <button className="px-6 py-3 bg-white text-primary rounded-xl font-bold border border-primary/20 hover:bg-primary hover:text-white transition-all">
                            Post Requirement
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
