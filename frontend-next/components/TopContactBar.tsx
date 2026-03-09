import { MapPin, Phone } from "lucide-react";

export default function TopContactBar() {
  return (
    <div className="w-full bg-black text-white">
      <div className="mx-auto flex h-[42px] max-w-[1800px] items-center justify-center gap-6 px-4 text-[11px] font-bold uppercase tracking-[0.06em] lg:justify-end lg:gap-7">
        <a href="tel:8604473361" className="flex items-center gap-1.5 whitespace-nowrap hover:opacity-80">
          <Phone className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Sales: (860) 447-3361</span>
        </a>

        <a href="tel:8604473361" className="flex items-center gap-1.5 whitespace-nowrap hover:opacity-80">
          <Phone className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Service: (860) 447-3361</span>
        </a>

        <a href="tel:8604473361" className="flex items-center gap-1.5 whitespace-nowrap hover:opacity-80">
          <Phone className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Parts: (860) 447-3361</span>
        </a>

        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>488 COLMAN ST, NEW LONDON, CT 06320</span>
        </div>
      </div>
    </div>
  );
}
