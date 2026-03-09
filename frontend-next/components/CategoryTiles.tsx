"use client";

import {
  ArrowRight,
  CarFront,
  Gem,
  Leaf,
  Settings,
  Tag,
  Users,
  Zap
} from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  { label: "SUVs", icon: CarFront, count: "1,240", href: "/cars?bodyType=SUV" },
  { label: "Hatchbacks", icon: CarFront, count: "850", href: "/cars?bodyType=Hatchback" },
  { label: "Electric", icon: Zap, count: "320", href: "/cars?fuel=Electric" },
  { label: "Hybrids", icon: Leaf, count: "410", href: "/cars?fuel=Hybrid" },
  { label: "7-Seaters", icon: Users, count: "150", href: "/cars?seats=7" },
  { label: "Automatics", icon: Settings, count: "2,100", href: "/cars?transmission=Automatic" },
  { label: "Luxury", icon: Gem, count: "95", href: "/cars?priceMin=40000" },
  { label: "Under UGX 10k", icon: Tag, count: "540", href: "/cars?priceMax=10000" }
];

export function CategoryTiles() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="mb-12">
          <h2 className="mb-2 text-3xl font-bold text-gray-900">Browse by category</h2>
          <p className="font-medium text-gray-500">Find the perfect vehicle for your lifestyle.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="group relative flex flex-col rounded-[2rem] border border-gray-100 bg-gray-50 p-8 transition-all duration-300 hover:border-[#4228c4]/20 hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
              >
                <div className="mb-4 text-gray-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#4228c4]">
                  <Icon className="h-9 w-9" />
                </div>
                <h3 className="mb-1 text-lg font-bold text-gray-900">{cat.label}</h3>
                <p className="text-sm font-bold text-gray-400 transition-colors group-hover:text-[#4228c4]">
                  {cat.count} vehicles
                </p>

                <div className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ArrowRight className="h-4 w-4 text-[#4228c4]" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
