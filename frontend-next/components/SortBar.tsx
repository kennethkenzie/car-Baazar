"use client";

import { Grid2x2, List, SlidersHorizontal } from "lucide-react";
import { Button } from "./Button";
import { Select } from "./Select";

export function SortBar({
  count,
  sort,
  onSort,
  view,
  onView,
  onOpenFilters
}: {
  count: number;
  sort: string;
  onSort: (value: string) => void;
  view: "grid" | "list";
  onView: (value: "grid" | "list") => void;
  onOpenFilters: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#4228c4] animate-pulse" />
        <p className="text-sm font-bold text-gray-900">{count.toLocaleString()} <span className="text-gray-400">results found</span></p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenFilters}
          className="md:hidden flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-4 py-2 text-sm font-bold text-gray-900 transition-all active:scale-95"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>

        <div className="w-48">
          <Select
            value={sort}
            onValueChange={onSort}
            placeholder="Sort by"
            options={[
              { label: "Relevance", value: "relevance" },
              { label: "Price: low-high", value: "price_asc" },
              { label: "Price: high-low", value: "price_desc" },
              { label: "Newest", value: "newest" },
              { label: "Mileage", value: "mileage" }
            ]}
          />
        </div>

        <div className="hidden sm:flex items-center p-1 rounded-xl bg-gray-50 border border-gray-100">
          <button
            onClick={() => onView("grid")}
            className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-white text-[#4228c4] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            aria-label="Grid view"
          >
            <Grid2x2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => onView("list")}
            className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-white text-[#4228c4] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            aria-label="List view"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
