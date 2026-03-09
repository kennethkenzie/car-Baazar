import { Suspense } from "react";
import { VehicleSearchPage } from "@/components/VehicleSearchPage";

export default function VansPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Used vans</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading vans...</div>}>
        <VehicleSearchPage type="VAN" />
      </Suspense>
    </div>
  );
}
