"use client";

import { DealerCard } from "@/components/DealerCard";
import { Input } from "@/components/Input";
import { getDealers } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

export default function DealersPage() {
  const [search, setSearch] = useState("");
  const query = useQuery({ queryKey: ["dealers"], queryFn: getDealers });

  const list = useMemo(() => {
    if (!query.data) return [];
    if (!search) return query.data;
    return query.data.filter((d) => `${d.name} ${d.city} ${d.postcode}`.toLowerCase().includes(search.toLowerCase()));
  }, [query.data, search]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Dealers</h1>
      <div className="grid gap-3 md:grid-cols-2">
        <Input placeholder="Search dealers" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Input placeholder="Location / postcode" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {list.map((dealer) => (
          <DealerCard key={dealer.id} dealer={dealer} />
        ))}
      </div>
    </div>
  );
}
