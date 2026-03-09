"use client";

import { DealerProfileForm } from "@/components/DealerProfileForm";
import { useAuth } from "@/components/providers/AuthProvider";

export default function RegisterDealerPage() {
  const { user, updateUser } = useAuth();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Register dealer</h1>
      <p className="text-sm text-slate-600">
        Create a dealer profile and link it to your admin account. After this, your uploads will use the linked dealer automatically.
      </p>
      <DealerProfileForm
        mode="create"
        user={user}
        onLinkedDealer={(dealerId) => {
          if (user) updateUser({ ...user, dealerId });
        }}
      />
    </div>
  );
}
