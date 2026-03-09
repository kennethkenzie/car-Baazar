"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Car, MessageSquare, LayoutDashboard, LogOut, Store, Users, Plus, ChevronRight, List, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/inventory", label: "Inventory", icon: List },
  { href: "/dashboard/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/dashboard/profile", label: "Profile", icon: Store },
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/dealers", label: "Dealers", icon: Store, adminOnly: true }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const canUpload = user?.email === "admin@carbaazar.com" && user.role === "ADMIN";

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="mx-auto flex max-w-[1600px] min-h-screen">

        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-gray-100 flex flex-col p-8 sticky top-0 h-screen">
          {/* Brand */}
          <Link href="/" className="mb-12 flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-2xl bg-[#4228c4] flex items-center justify-center text-white shadow-lg shadow-[#4228c4]/20 group-hover:scale-110 transition-transform">
              <Car className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg leading-none tracking-tight text-gray-900">Car Baazar</span>
              <span className="text-[10px] font-bold text-[#4228c4] uppercase tracking-widest mt-0.5">Dealer Pro</span>
            </div>
          </Link>

          <nav className="flex flex-col gap-2">
            {nav.filter(item => !item.adminOnly || canUpload).map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between group px-5 py-4 rounded-2xl text-sm font-bold transition-all ${active
                    ? "bg-[#4228c4] text-white shadow-xl shadow-[#4228c4]/20"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </div>
                  {active && <ChevronRight className="h-4 w-4 text-white/50" />}
                </Link>
              );
            })}
          </nav>

          {/* Add vehicle shortcut */}
          {canUpload ? (
            <div className="mt-8 pt-8 border-t border-gray-50">
              <Link href="/dashboard/inventory/new">
                <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-4 text-sm font-bold text-white hover:bg-[#121212] transition-all shadow-lg active:scale-95 group">
                  <Plus className="h-4 w-4 group-hover:rotate-90 transition-transform" />
                  Add Vehicle
                </button>
              </Link>
            </div>
          ) : null}

          {/* Logout */}
          <div className="mt-auto">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 flex flex-col p-12">
          {/* Breadcrumb / Top Bar */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300">
              <span className="text-gray-400">Portal</span>
              <ChevronRight className="h-3 w-3" />
              <span>Dashboard</span>
              {pathname.split("/").slice(2).map((seg, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-[#4228c4]">{seg.replace(/-/g, " ")}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition-all hover:border-black hover:text-black"
              >
                Back to Website
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="h-10 w-10 rounded-full bg-gray-100 border border-gray-200" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-900">Dealer Admin</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Active Now</span>
              </div>
            </div>
          </div>

          <div className="flex-1">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
