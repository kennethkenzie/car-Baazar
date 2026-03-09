"use client";

import { getVehicles } from "@/lib/api";
import { vehicles } from "@/lib/mock/vehicles";
import { VehicleType } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { FiltersDrawer } from "./FiltersDrawer";
import { FilterValue, FiltersSidebar } from "./FiltersSidebar";
import { Pagination } from "./Pagination";
import { Skeleton } from "./Skeleton";
import { SortBar } from "./SortBar";
import { VehicleCard } from "./VehicleCard";

const defaults: FilterValue = {
  q: "",
  make: "",
  model: "",
  priceMin: "",
  priceMax: "",
  yearMin: "",
  yearMax: "",
  mileageMax: "",
  fuel: "",
  transmission: "",
  bodyType: "",
  distance: "",
  postcode: ""
};

export function VehicleSearchPage({ type }: { type: VehicleType }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [filter, setFilter] = useState<FilterValue>({
    ...defaults,
    q: params.get("q") || "",
    make: params.get("make") || "",
    model: params.get("model") || "",
    priceMin: params.get("priceMin") || "",
    priceMax: params.get("priceMax") || "",
    yearMin: params.get("yearMin") || "",
    yearMax: params.get("yearMax") || "",
    mileageMax: params.get("mileageMax") || "",
    fuel: params.get("fuel") || "",
    transmission: params.get("transmission") || "",
    bodyType: params.get("bodyType") || "",
    distance: params.get("distance") || "",
    postcode: params.get("postcode") || ""
  });

  const sort = params.get("sort") || "relevance";
  const page = Number(params.get("page") || "1");

  const modelOptions = useMemo(() => {
    const scoped = vehicles.filter((v) => v.type === type && (!filter.make || v.make === filter.make));
    return Array.from(new Set(scoped.map((v) => v.model)));
  }, [filter.make, type]);

  const makeOptions = useMemo(() => {
    return Array.from(new Set(vehicles.filter((v) => v.type === type).map((v) => v.make)));
  }, [type]);

  useEffect(() => {
    const handle = setTimeout(() => {
      const q = new URLSearchParams();
      q.set("sort", sort);
      q.set("page", String(page));
      (Object.keys(filter) as Array<keyof FilterValue>).forEach((k) => {
        if (filter[k]) q.set(k, filter[k]);
      });
      router.replace(`${pathname}?${q.toString()}`, { scroll: false });
    }, 300);
    return () => clearTimeout(handle);
  }, [filter, page, pathname, router, sort]);

  const query = useQuery({
    queryKey: ["vehicles", type, filter, sort, page],
    queryFn: () =>
      getVehicles({
        type,
        sort: sort as any,
        page,
        perPage: 6,
        q: filter.q || undefined,
        make: filter.make || undefined,
        model: filter.model || undefined,
        priceMin: filter.priceMin ? Number(filter.priceMin) : undefined,
        priceMax: filter.priceMax ? Number(filter.priceMax) : undefined,
        yearMin: filter.yearMin ? Number(filter.yearMin) : undefined,
        yearMax: filter.yearMax ? Number(filter.yearMax) : undefined,
        mileageMax: filter.mileageMax ? Number(filter.mileageMax) : undefined,
        fuel: (filter.fuel as any) || undefined,
        transmission: (filter.transmission as any) || undefined,
        bodyType: filter.bodyType || undefined,
        distance: filter.distance ? Number(filter.distance) : undefined,
        postcode: filter.postcode || undefined
      })
  });

  const setSort = (value: string) => {
    const q = new URLSearchParams(params.toString());
    q.set("sort", value);
    q.set("page", "1");
    router.push(`${pathname}?${q.toString()}`);
  };

  const onPageChange = (nextPage: number) => {
    const q = new URLSearchParams(params.toString());
    q.set("page", String(nextPage));
    router.push(`${pathname}?${q.toString()}`);
  };

  const saveSearch = () => {
    window.localStorage.setItem(`saved-search-${type.toLowerCase()}`, JSON.stringify({ filter, sort }));
    alert("Search saved");
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-28 pb-20">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="flex flex-col gap-8">
          {/* Header Area */}
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold text-[#121212] tracking-tight">
              Used {type.toLowerCase()}s for sale
            </h1>
            <p className="text-gray-500 font-medium">Browse verified listings from trusted dealers in your area.</p>
          </div>

          <SortBar
            count={query.data?.meta.total || 0}
            sort={sort}
            onSort={setSort}
            view={view}
            onView={setView}
            onOpenFilters={() => setDrawerOpen(true)}
          />

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
            <div className="hidden lg:block relative">
              <div className="sticky top-32">
                <FiltersSidebar
                  value={filter}
                  makeOptions={makeOptions}
                  modelOptions={modelOptions}
                  onChange={(next) => setFilter((prev) => ({ ...prev, ...next }))}
                  onReset={() => setFilter(defaults)}
                  onSave={saveSearch}
                />
              </div>
            </div>

            <div className="space-y-8">
              {query.isLoading ? (
                <div className={`grid gap-6 ${view === "grid" ? "md:grid-cols-2 lg:grid-cols-2" : "grid-cols-1"}`}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-[460px] rounded-[2rem]" />
                  ))}
                </div>
              ) : (
                <div className={`grid gap-6 ${view === "grid" ? "md:grid-cols-2 lg:grid-cols-2" : "grid-cols-1"}`}>
                  {query.data?.data.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} view={view} />
                  ))}
                </div>
              )}

              <div className="pt-8 border-t border-gray-100">
                <Pagination
                  page={query.data?.meta.page || 1}
                  lastPage={query.data?.meta.lastPage || 1}
                  onPageChange={onPageChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <FiltersDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        value={filter}
        makeOptions={makeOptions}
        modelOptions={modelOptions}
        onChange={(next) => setFilter((prev) => ({ ...prev, ...next }))}
        onReset={() => setFilter(defaults)}
        onSave={saveSearch}
      />
    </div>
  );
}
