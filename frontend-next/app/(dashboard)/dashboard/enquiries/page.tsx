"use client";

import { getDealerEnquiries } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Mail, Phone, MessageSquare, ChevronRight, Inbox } from "lucide-react";

const statuses = ["NEW", "CONTACTED", "TEST_DRIVE", "NEGOTIATION", "WON", "LOST"] as const;

export default function EnquiriesPage() {
  const query = useQuery({
    queryKey: ["dealer-enquiries-board"],
    queryFn: getDealerEnquiries
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = query.data?.find((x) => x.id === selectedId) ?? null;

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-extrabold text-[#121212] tracking-tight mb-2">Enquiries Inbox</h1>
        <p className="text-gray-500 font-medium">Track and respond to potential buyers efficiently.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {statuses.map((status) => (
            <div key={status} className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{status}</span>
                <span className="h-5 w-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">
                  {query.data?.filter((e) => e.status === status).length ?? 0}
                </span>
              </div>
              <div className="space-y-3">
                {query.data
                  ?.filter((e) => e.status === status)
                  .map((e) => (
                    <button
                      key={e.id}
                      onClick={() => setSelectedId(e.id)}
                      className={`w-full text-left p-5 rounded-[1.5rem] border transition-all duration-300 ${selectedId === e.id
                        ? "bg-[#4228c4] border-[#4228c4] text-white shadow-xl shadow-[#4228c4]/20"
                        : "bg-white border-gray-100 text-gray-900 hover:border-[#4228c4]/30 hover:shadow-sm"
                        }`}
                    >
                      <p className="font-bold text-sm mb-1">{e.name}</p>
                      <p className={`text-[10px] font-bold uppercase tracking-wider ${selectedId === e.id ? "text-white/60" : "text-gray-400"}`}>
                        {e.vehicleId}
                      </p>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:relative">
          <div className="sticky top-32">
            {selected ? (
              <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-xl shadow-gray-200/50 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-[#4228c4]/10 flex items-center justify-center text-[#4228c4]">
                      <MessageSquare className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{selected.name}</h2>
                      <p className="text-[10px] font-bold text-[#4228c4] uppercase tracking-widest">Enquiry Details</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm font-bold text-gray-600">
                      <Mail className="h-4 w-4 text-gray-300" />
                      {selected.email}
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold text-gray-600">
                      <Phone className="h-4 w-4 text-gray-300" />
                      {selected.phone}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="h-3 w-3 text-gray-400" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Message</span>
                  </div>
                  <p className="text-sm font-medium text-gray-700 leading-relaxed italic">
                    "{selected.message}"
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-50 flex flex-col gap-3">
                  <button className="w-full bg-[#4228c4] text-white rounded-2xl py-4 font-bold text-sm shadow-lg shadow-[#4228c4]/20 hover:bg-[#3621a1] transition-all">
                    Send Response
                  </button>
                  <button className="w-full bg-white border border-gray-100 text-gray-900 rounded-2xl py-4 font-bold text-sm hover:bg-gray-50 transition-all">
                    Mark as Contacted
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50/50 rounded-[2.5rem] p-20 border border-dashed border-gray-200 text-center flex flex-col items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-gray-300 shadow-sm mb-4">
                  <ChevronRight className="h-8 w-8" />
                </div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Select an enquiry</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
