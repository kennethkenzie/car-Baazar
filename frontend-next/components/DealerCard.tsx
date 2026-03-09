import { Dealer } from "@/lib/types";
import { Building2, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function DealerCard({ dealer }: { dealer: Dealer }) {
  const logo = dealer.logo || dealer.logoUrl || "https://picsum.photos/seed/dealer-default/120/120";
  return (
    <article className="group border border-black/10 bg-white p-5 shadow-sm transition-all duration-300 hover:border-black/20 hover:-translate-y-0.5">
      <div className="mb-4 flex items-center gap-3">
        <Image
          src={logo}
          alt={dealer.name}
          width={52}
          height={52}
          className="rounded-full object-cover border border-white/10"
        />
        <div>
          <h3 className="font-semibold text-black">{dealer.name}</h3>
          <p className="flex items-center gap-1 text-sm text-black/50">
            <Building2 className="h-3.5 w-3.5" />
            {dealer.city}
          </p>
        </div>
      </div>
      <p className="mb-4 text-sm text-black/50 leading-relaxed">{dealer.description}</p>
      <div className="mb-4">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${dealer.status === "ACTIVE"
            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
            : "bg-amber-500/15 text-amber-400 border border-amber-500/20"
            }`}
        >
          {dealer.status}
        </span>
      </div>
      <Link
        href={`/dealers/${dealer.slug}`}
        className="text-sm font-semibold text-black hover:text-black/60 transition-colors"
      >
        View profile →
      </Link>
    </article>
  );
}
