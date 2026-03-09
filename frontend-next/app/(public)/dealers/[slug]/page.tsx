import { VehicleCard } from "@/components/VehicleCard";
import { getDealer } from "@/lib/api";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function DealerProfilePage({ params }: { params: { slug: string } }) {
  const dealer = await getDealer(params.slug);
  if (!dealer) notFound();
  const logo = dealer.logo || dealer.logoUrl || "https://picsum.photos/seed/dealer-default/120/120";

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex items-center gap-4">
          <Image src={logo} alt={dealer.name} width={76} height={76} className="rounded-full object-cover" />
          <div>
            <h1 className="text-2xl font-bold">{dealer.name}</h1>
            <p className="text-slate-600">
              {dealer.city} · {dealer.postcode}
            </p>
          </div>
        </div>
        <p className="text-slate-700">{dealer.description}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Dealer inventory</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {dealer.inventory.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>
    </div>
  );
}
