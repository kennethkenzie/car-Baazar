import { Suspense } from "react";
import { VehicleSearchPage } from "@/components/VehicleSearchPage";

export default function CarsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Used cars</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading cars...</div>}>
        <VehicleSearchPage type="CAR" />
      </Suspense>
    </div>
  );
}
