"use client";

import { DealerProfileForm } from "@/components/DealerProfileForm";
import { useAuth } from "@/components/providers/AuthProvider";
import { getMyDealerReal } from "@/lib/api";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const dealerQuery = useQuery({
    queryKey: ["my-dealer"],
    queryFn: getMyDealerReal,
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Dealer profile</h1>
      <p className="text-sm text-slate-600">
        Edit your linked dealer details here. Your account stays <span className="font-semibold">ADMIN</span> and keeps its dealer link.
      </p>
      {user?.dealerId ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          Your admin account is linked to dealer ID {user.dealerId}.
        </div>
      ) : null}
      {dealerQuery.isLoading ? <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">Loading dealer profile...</div> : null}
      {!dealerQuery.isLoading && !dealerQuery.data ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          No dealer is linked to this account yet. <Link href="/dashboard/dealers/new" className="font-semibold underline">Register a dealer here</Link>.
        </div>
      ) : null}
      {dealerQuery.data ? <DealerProfileForm mode="edit" initialDealer={dealerQuery.data} user={user} /> : null}
    </div>
  );
}
