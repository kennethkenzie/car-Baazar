"use client";

import { ShieldCheck, Calendar, RefreshCw, ThumbsUp } from "lucide-react";

const STEPS = [
    {
        title: "Verified Inventory",
        desc: "Every listing is vetted for quality and history by our dealer partners.",
        icon: ShieldCheck,
    },
    {
        title: "150-Point Inspection",
        desc: "Most vehicles undergo a rigorous multi-point check before being listed.",
        icon: ThumbsUp,
    },
    {
        title: "Simple Financing",
        desc: "Get an instant decision on PCP or HP finance from multiple lenders.",
        icon: Calendar,
    },
    {
        title: "Easy Part-Exchange",
        desc: "Get a guaranteed offer for your current car in minutes.",
        icon: RefreshCw,
    },
];

export function TrustBlocks() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="mx-auto max-w-[1440px] px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-extrabold text-[#121212] mb-4">Why choose Car Baazar?</h2>
                    <p className="text-gray-600 text-lg">
                        We make buying and selling cars as simple as ordering a pizza.
                        Transparent, secure, and entirely dealer-backed.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {STEPS.map((step) => {
                        const Icon = step.icon;
                        return (
                            <div key={step.title} className="flex flex-col items-center text-center group">
                                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 group-hover:bg-[#4228c4] transition-all duration-300">
                                    <Icon className="h-8 w-8 text-[#4228c4] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-gray-900">{step.title}</h3>
                                <p className="text-gray-500 leading-relaxed font-medium px-4">
                                    {step.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
