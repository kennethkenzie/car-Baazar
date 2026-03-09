"use client";

import Link from "next/link";
import { Button } from "@/components/Button";
import { useAuth } from "@/components/providers/AuthProvider";

export default function EditVehiclePage({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const canUpload = user?.email === "admin@carbaazar.com" && user.role === "ADMIN";

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">Edit vehicle {params.id}</h1>
      <p className="text-slate-600">Use the wizard to edit listing details, photos, and publication status.</p>
      {canUpload ? (
        <Link href="/dashboard/inventory/new">
          <Button>Open wizard</Button>
        </Link>
      ) : null}
    </div>
  );
}
