"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  items,
  defaultValue
}: {
  items: Array<{ id: string; label: string; content: React.ReactNode }>;
  defaultValue?: string;
}) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium",
              active === item.id ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100"
            )}
            aria-pressed={active === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div>{items.find((x) => x.id === active)?.content}</div>
    </div>
  );
}
