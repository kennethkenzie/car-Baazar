import { EnquiryModal } from "@/components/EnquiryModal";
import { VehicleCard } from "@/components/VehicleCard";
import { VehicleGallery } from "@/components/VehicleGallery";
import { getSimilarVehiclesReal, getVehicleReal } from "@/lib/api";
import { formatGBP } from "@/lib/utils";
import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, History, Fuel, Zap, Calendar, Gauge, Info } from "lucide-react";

export default async function VanDetailPage({ params }: { params: { slug: string } }) {
  const vehicle = await getVehicleReal(params.slug);
  if (!vehicle || vehicle.type !== "VAN") notFound();
  const similar = await getSimilarVehiclesReal(params.slug, vehicle.type);
  const features = Array.isArray(vehicle.features)
    ? vehicle.features
    : vehicle.features.split(/\r?\n/).map((feature) => feature.trim()).filter(Boolean);

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-28 pb-32">
      <div className="mx-auto max-w-[1440px] px-6">
        {/* Gallery Section */}
        <div className="mb-12">
          <VehicleGallery images={vehicle.images} title={`${vehicle.make} ${vehicle.model}`} />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-12">
            {/* Header Info */}
            <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-[#4228c4]/10 text-[#4228c4] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Verified Van
                </span>
                <span className="text-gray-300">â€¢</span>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">{vehicle.postcode}</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-extrabold text-[#121212] leading-tight mb-4">
                {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-xl font-bold text-gray-500 mb-8">{vehicle.trim}</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-gray-50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Year</p>
                    <p className="text-sm font-extrabold text-gray-900 text-center">{vehicle.year}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                    <Gauge className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Mileage</p>
                    <p className="text-sm font-extrabold text-gray-900 text-center">{vehicle.mileage.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                    <Fuel className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Fuel</p>
                    <p className="text-sm font-extrabold text-gray-900 text-center">{vehicle.fuel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Trans</p>
                    <p className="text-sm font-extrabold text-gray-900 text-center">{vehicle.transmission}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Van History & Features */}
            <div className="grid gap-8">
              <section className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                  <History className="h-6 w-6 text-[#4228c4]" />
                  Van history
                </h2>
                <div className="grid lg:grid-cols-2 gap-4">
                  {[
                    "HPI Clear & Proven History",
                    "No Recorded Accidents",
                    "Service Record Verified",
                    "UK Dealer Sourced"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <ShieldCheck className="h-5 w-5 text-green-500" />
                      <span className="text-sm font-bold text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-8">Key features</h2>
                <ul className="grid grid-cols-2 gap-x-12 gap-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm font-medium text-gray-600">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#4228c4] mt-1.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">About this van</h2>
                <p className="text-gray-600 leading-relaxed font-medium whitespace-pre-wrap">
                  {vehicle.description}
                </p>
              </section>
            </div>
          </div>

          <aside className="lg:relative">
            <div className="sticky top-32 space-y-6">
              <div className="bg-[#121212] rounded-2xl p-10 text-white shadow-2xl overflow-hidden relative group">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-white/5 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />

                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Price (ex. VAT)</p>
                <p className="text-5xl font-black mb-1">{formatGBP(vehicle.price)}</p>
                <p className="text-sm font-bold text-gray-400 mb-10">PCP available from UGX 480/mo</p>

                <div className="space-y-3 relative z-10">
                  <EnquiryModal vehicleId={vehicle.id} dealerId={vehicle.dealerId} />
                  <button className="w-full bg-white/10 hover:bg-white/20 text-white rounded-2xl py-4 font-bold text-sm transition-all">
                    Finance Enquiry
                  </button>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                    <History className="h-5 w-5 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Rapid Collection</p>
                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Ready today</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="h-4 w-4 text-[#4228c4]" />
                  <p className="text-sm font-bold text-gray-900 uppercase tracking-widest">Dealer Info</p>
                </div>
                <p className="text-sm font-medium text-gray-600 leading-relaxed mb-6">
                  Listed by a Car Baazar Verified Van Dealer. View dealer details and other stock below.
                </p>
                <button className="text-sm font-bold text-[#4228c4] hover:underline">
                  Visit Dealer Page â†’
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Vans */}
        <section className="mt-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-extrabold text-[#121212]">Similar vans</h2>
            <button className="text-[#4228c4] font-bold hover:underline">
              Browse all â†’
            </button>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {similar.slice(0, 4).map((item) => (
              <VehicleCard key={item.id} vehicle={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

