"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export default function ContactPage() {
    return (
        <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
                    Get in Touch
                </h1>
                <p className="text-lg text-gray-600">
                    Have questions? We're here to help. Reach out to our team.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="flex gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white shrink-0">
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Call us</h3>
                            <p className="text-gray-600">Mon-Fri from 9am to 6pm.</p>
                            <p className="font-semibold text-black mt-1">020 7946 0000</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white shrink-0">
                            <Mail className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Email us</h3>
                            <p className="text-gray-600">We'll respond within 24 hours.</p>
                            <p className="font-semibold text-black mt-1">support@carbaazar.com</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white shrink-0">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Visit us</h3>
                            <p className="text-gray-600">Our flagship showroom in London.</p>
                            <p className="font-semibold text-black mt-1">123 Car Street, London, E1 6AN</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <form className="grid gap-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">First Name</label>
                                <Input placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Last Name</label>
                                <Input placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email Address</label>
                            <Input type="email" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Subject</label>
                            <Input placeholder="How can we help?" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Message</label>
                            <textarea
                                className="flex min-h-[150px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Tell us more about your inquiry..."
                            />
                        </div>
                        <Button className="w-full md:w-auto flex items-center gap-2">
                            <Send className="h-4 w-4" />
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
