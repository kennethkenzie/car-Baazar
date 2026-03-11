import { notFound } from "next/navigation";
import VehicleDetails from "@/components/vehicle/VehicleDetails";
import SimilarVehicles from "@/components/vehicle/SimilarVehicles";
import { getSimilarVehicles, getVehicle } from "@/lib/api";

type PageProps = {
  params: {
    slug: string;
  };
};

export default async function VanDetailsPage({ params }: PageProps) {
  const vehicle = await getVehicle(params.slug);

  if (!vehicle || vehicle.type !== "VAN") {
    notFound();
  }

  const similar = await getSimilarVehicles(params.slug);

  return (
    <main className="container-custom py-10">
      <VehicleDetails vehicle={vehicle} />
      <div className="mt-12">
        <SimilarVehicles vehicles={similar} />
      </div>
    </main>
  );
}
