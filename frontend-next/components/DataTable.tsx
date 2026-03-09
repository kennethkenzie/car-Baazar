"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

type Column<T> = {
  key: keyof T | "actions";
  label: string;
  render?: (item: T) => React.ReactNode;
};

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  searchKey,
  loading
}: {
  data: T[];
  columns: Column<T>[];
  searchKey?: keyof T;
  loading?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(string | number)[]>([]);

  const filtered = useMemo(() => {
    if (!searchKey || !query) return data;
    return data.filter((row) => String(row[searchKey]).toLowerCase().includes(query.toLowerCase()));
  }, [data, query, searchKey]);

  return (
    <div className="space-y-6">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
        <input
          placeholder="Search results..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-gray-100 bg-gray-50 pl-10 pr-4 py-3 text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4228c4]/20 transition"
        />
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-gray-100 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                <th className="px-6 py-5">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-[#4228c4] focus:ring-[#4228c4]/20"
                    aria-label="Select all"
                    checked={selected.length > 0 && selected.length === filtered.length}
                    onChange={(e) => setSelected(e.target.checked ? filtered.map((x) => x.id) : [])}
                  />
                </th>
                {columns.map((c) => (
                  <th key={String(c.key)} className="px-6 py-5">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 w-4 bg-gray-100 rounded" /></td>
                    {columns.map((_, j) => (
                      <td key={j} className="px-6 py-4"><div className="h-4 w-32 bg-gray-50 rounded" /></td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-gray-400 font-medium">
                    No results found matching your search.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-[#4228c4] focus:ring-[#4228c4]/20"
                        aria-label={`Select ${row.id}`}
                        checked={selected.includes(row.id)}
                        onChange={(e) =>
                          setSelected((prev) => (e.target.checked ? [...prev, row.id] : prev.filter((id) => id !== row.id)))
                        }
                      />
                    </td>
                    {columns.map((c) => (
                      <td key={String(c.key)} className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">
                        {c.render ? c.render(row) : String(row[c.key as keyof T] ?? "")}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between px-2">
        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
          {selected.length} entries selected
        </p>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Showing {filtered.length} of {data.length} total entries
        </p>
      </div>
    </div>
  );
}
