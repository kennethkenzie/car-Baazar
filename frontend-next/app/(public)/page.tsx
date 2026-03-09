import { CategoryTiles } from "@/components/CategoryTiles";
import { SearchHero } from "@/components/SearchHero";
import { TrustBlocks } from "@/components/TrustBlocks";
import { VehicleCard } from "@/components/VehicleCard";
import { getVehiclesReal } from "@/lib/api";
import Link from "next/link";

export default async function HomePage() {
  const { data: latestVehicles } = await getVehiclesReal({ sort: "newest", perPage: 4 });

  return (
    <div className="bg-white min-h-screen">
      <SearchHero />

      <CategoryTiles />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest additions</h2>
              <p className="text-gray-500 font-medium">Be the first to see our newest stock.</p>
            </div>
            <Link href="/cars" className="text-[#4228c4] font-bold hover:underline mb-1">
              View all cars →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <TrustBlocks />

      <section className="py-24 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="rounded-[3rem] bg-[#4228c4] p-12 lg:p-20 overflow-hidden relative group">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110" />

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                Want to sell<br />or part-exchange?
              </h2>
              <p className="text-xl text-white/70 mb-10 font-medium leading-relaxed">
                Get a guaranteed offer in under 2 minutes. We'll pick up your car
                from your door and pay you the same day.
              </p>
              <Link href="/sell-my-car">
                <button className="bg-white text-[#4228c4] px-10 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Get a valuation
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
