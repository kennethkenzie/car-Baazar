"use client";

import { Badge } from "@/components/Badge";
import { Input } from "@/components/Input";
import { getArticles } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AdvicePage() {
  const [search, setSearch] = useState("");
  const query = useQuery({ queryKey: ["articles", search], queryFn: () => getArticles(search) });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Advice hub</h1>
      <Input placeholder="Search articles" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="grid gap-4 md:grid-cols-3">
        {query.data?.map((article) => (
          <Link key={article.id} href={`/advice/${article.slug}`} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <Image src={article.coverImage} alt={article.title} width={700} height={400} className="h-44 w-full object-cover" />
            <div className="space-y-2 p-4">
              <Badge>{article.category}</Badge>
              <h2 className="font-semibold text-slate-900">{article.title}</h2>
              <p className="text-sm text-slate-600">{article.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
