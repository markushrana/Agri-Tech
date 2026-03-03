"use client";

import { ShoppingBag, Truck, BarChart3, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Retailers() {
    return (
        <main className="min-h-screen pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center space-y-4 mb-20">
                    <h1 className="text-4xl lg:text-6xl font-bold text-foreground">For Retailers</h1>
                    <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
                        Source fresher, cheaper, and more reliably with AgriConnect.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-12">
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                                <ShoppingBag className="text-secondary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Direct Bulk Sourcing</h3>
                                <p className="text-foreground/60">Negotiate directly with farmers for high-volume orders without intermediary markups.</p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                <Truck className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Integrated Logistics</h3>
                                <p className="text-foreground/60">Real-time tracking from the farm gate to your loading dock. We handle the complexity.</p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                                <BarChart3 className="text-secondary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Inventory Intelligence</h3>
                                <p className="text-foreground/60">Predictive alerts on harvest seasons and pricing trends to optimize your stock levels.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-foreground rounded-[3rem] p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <h2 className="text-3xl font-bold mb-8">Ready to transform your sourcing?</h2>
                        <ul className="space-y-6 mb-12">
                            {[
                                "Access to 500+ verified farms",
                                "Up to 30% reduction in sourcing costs",
                                "Total traceability for every shipment",
                                "Easy digital payments and invoicing"
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-4 text-white/80">
                                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/signup?role=retailer" className="block w-full text-center py-4 bg-primary text-white rounded-2xl font-bold hover:scale-[1.02] transition-all">
                            Join as a Retailer
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
