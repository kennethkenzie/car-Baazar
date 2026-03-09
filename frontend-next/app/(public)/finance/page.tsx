"use client";

import { Calculator, CreditCard, PiggyBank, Briefcase } from "lucide-react";
import { Button } from "@/components/Button";

export default function FinancePage() {
    return (
        <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
                    Car Finance Made Simple
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Flexible options tailored to your budget. Get a decision in minutes and drive away today.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="rounded-2xl border border-gray-200 p-8 hover:border-black transition-colors group">
                    <div className="h-12 w-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                        <CreditCard className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">PCP Finance</h3>
                    <p className="text-gray-600 mb-6">
                        Lower monthly payments with the option to buy, exchange, or return the car at the end of your term.
                    </p>
                    <Button variant="secondary" className="w-full">Learn More</Button>
                </div>

                <div className="rounded-2xl border border-gray-200 p-8 hover:border-black transition-colors group">
                    <div className="h-12 w-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                        <Briefcase className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Hire Purchase</h3>
                    <p className="text-gray-600 mb-6">
                        A straightforward way to own your car. Spread the cost with regular monthly payments until it's yours.
                    </p>
                    <Button variant="secondary" className="w-full">Learn More</Button>
                </div>

                <div className="rounded-2xl border border-gray-200 p-8 hover:border-black transition-colors group">
                    <div className="h-12 w-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                        <PiggyBank className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Part Exchange</h3>
                    <p className="text-gray-600 mb-6">
                        Use your current car as a deposit. We offer competitive valuations to help you upgrade.
                    </p>
                    <Button variant="secondary" className="w-full">Get Valuation</Button>
                </div>
            </div>

            <section className="bg-black text-white rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-md">
                    <h2 className="text-3xl font-bold mb-4">Calculate your payments</h2>
                    <p className="text-gray-400">
                        Use our finance calculator to see how much you could borrow and what your monthly repayments might look like.
                    </p>
                </div>
                <Button className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg h-auto flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Start Calculating
                </Button>
            </section>
        </div>
    );
}
