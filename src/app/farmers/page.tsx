"use client";

import { Sprout, DollarSign, Users, ShieldCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Farmers() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-primary/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center space-y-4 mb-20">
                    <h1 className="text-4xl lg:text-6xl font-bold text-foreground">For Farmers</h1>
                    <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
                        Take control of your pricing and reach consistent buyers globally.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="bg-white rounded-[3rem] p-12 border border-border shadow-2xl shadow-primary/5 relative overflow-hidden order-2 lg:order-1">
                        <h2 className="text-3xl font-bold mb-8">Empower your agricultural business</h2>
                        <ul className="space-y-6 mb-12">
                            {[
                                "Set your own transparent pricing",
                                "Instant payouts upon delivery confirmation",
                                "Direct connection to high-volume buyers",
                                "Professional logistics support included"
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-4 text-foreground/70 font-medium">
                                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/signup?role=farmer" className="block w-full text-center py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all">
                            Join as a Farmer
                        </Link>
                    </div>

                    <div className="space-y-12 order-1 lg:order-2">
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                <DollarSign className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Better Profit Margins</h3>
                                <p className="text-foreground/60">By removing middlemen, you keep a larger share of the value of your hard work.</p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                <Users className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Steady Demand</h3>
                                <p className="text-foreground/60">Build lasting relationships with retailers who value your quality and consistency.</p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                <ShieldCheck className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Secure Transactions</h3>
                                <p className="text-foreground/60">Every retailer is vetted, and all payments are secured via our escrow-locked system.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
