"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function VehicleGallery({ images, title }: { images: (string | { url: string })[]; title: string }) {
  const [active, setActive] = useState(0);
  const normalizedImages = images?.length ? images.map((img) => (typeof img === "string" ? img : img.url)) : ['/placeholder-car.jpg'];
  const current = normalizedImages[active] ?? normalizedImages[0];

  return (
    <div className="space-y-6">
      <div className="relative group overflow-hidden rounded-2xl bg-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.1)] border border-gray-100">
        <Image
          src={current}
          alt={title}
          width={1200}
          height={680}
          className="h-[400px] w-full object-cover md:h-[600px] transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-6 right-6">
          <span className="rounded-full bg-white/90 backdrop-blur px-4 py-2 text-xs font-bold text-gray-900 shadow-sm border border-white/20">
            {active + 1} / {normalizedImages.length} photos
          </span>
        </div>
      </div>

      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        {normalizedImages.slice(0, 8).map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActive(idx)}
            className={cn(
              "relative overflow-hidden rounded-[1rem] aspect-[4/3] border-2 transition-all duration-300",
              active === idx ? "border-[#4228c4] ring-4 ring-[#4228c4]/10" : "border-transparent opacity-60 hover:opacity-100"
            )}
          >
            <Image
              src={img}
              alt={`${title} ${idx + 1}`}
              width={220}
              height={140}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
