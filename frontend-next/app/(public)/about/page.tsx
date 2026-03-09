"use client";

import { Info, Users, Award, ShieldCheck } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-4xl px-6 py-16">
            <section className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
                    About Car Baazar
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                    We're on a mission to make car buying and selling as simple and transparent as possible.
                    Founded in 2024, Car Baazar has quickly grown to become one of the UK's most trusted
                    automotive marketplaces.
                </p>
            </section>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-black">
                        <Users className="h-6 w-6" />
                        <h2 className="text-xl font-bold">Our Community</h2>
                    </div>
                    <p className="text-gray-600">
                        We connect thousands of buyers with certified dealers across the country,
                        ensuring every transaction is backed by quality and trust.
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-black">
                        <ShieldCheck className="h-6 w-6" />
                        <h2 className="text-xl font-bold">Safe & Secure</h2>
                    </div>
                    <p className="text-gray-600">
                        Every listing on our platform is verified. We use advanced security measures
                        to protect both our buyers and our sellers.
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-black">
                        <Award className="h-6 w-6" />
                        <h2 className="text-xl font-bold">Award Winning</h2>
                    </div>
                    <p className="text-gray-600">
                        Recognized for innovation in the automotive tech space, we continue to
                        evolve our platform to better serve you.
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-black">
                        <Info className="h-6 w-6" />
                        <h2 className="text-xl font-bold">Always Improving</h2>
                    </div>
                    <p className="text-gray-600">
                        Our team of engineers and car experts works tirelessly to bring you the
                        best searching and listing experience.
                    </p>
                </div>
            </div>

            <section className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-2xl font-bold mb-4">Join our journey</h2>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Whether you're looking for your first car or your next upgrade,
                    we're here to help you every step of the way.
                </p>
            </section>
        </div >
    );
}
