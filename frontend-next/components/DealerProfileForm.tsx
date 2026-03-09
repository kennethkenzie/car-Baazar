"use client";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { createDealerReal, updateMyDealerReal } from "@/lib/api";
import { Dealer, User } from "@/lib/types";
import { useState } from "react";

type DealerFormProps = {
  initialDealer?: Dealer | null;
  user: User | null;
  onLinkedDealer?: (dealerId: number) => void;
  mode: "create" | "edit";
};

type DealerFormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  postcode: string;
  description: string;
  username: string;
  password: string;
};

const buildState = (dealer?: Dealer | null, user?: User | null): DealerFormState => ({
  name: dealer?.name ?? "",
  phone: dealer?.phone ?? "",
  email: dealer?.email ?? user?.email ?? "admin@carbaazar.com",
  address: dealer?.address ?? "",
  postcode: dealer?.postcode ?? "",
  description: dealer?.description ?? "",
  username: "",
  password: "",
});

export function DealerProfileForm({ initialDealer, user, onLinkedDealer, mode }: DealerFormProps) {
  const [form, setForm] = useState<DealerFormState>(() => buildState(initialDealer, user));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const setValue = (key: keyof DealerFormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (mode === "edit" && (key === "username" || key === "password")) return;
        if (value) formData.append(key, value);
      });

      if (mode === "create") {
        const result = await createDealerReal(formData);
        if (result.user?.dealerId) onLinkedDealer?.(result.user.dealerId);
        setMessage("Dealer registered and linked to your admin account.");
      } else {
        const dealer = await updateMyDealerReal(formData);
        setForm(buildState(dealer, user));
        setMessage("Dealer profile updated.");
      }
    } catch (err: any) {
      setError(err.message || "Unable to save dealer profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {message ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">{message}</div> : null}
      {error ? <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-2">
        <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" placeholder="Dealer name" value={form.name} onChange={(e) => setValue("name", e.target.value)} />
        <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" placeholder="Phone" value={form.phone} onChange={(e) => setValue("phone", e.target.value)} />
        <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" placeholder="Email" value={form.email} onChange={(e) => setValue("email", e.target.value)} />
        <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" placeholder="Address" value={form.address} onChange={(e) => setValue("address", e.target.value)} />
        <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" placeholder="Postcode" value={form.postcode} onChange={(e) => setValue("postcode", e.target.value)} />
        {mode === "create" ? (
          <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" placeholder="Dealer username" value={form.username} onChange={(e) => setValue("username", e.target.value)} />
        ) : null}
        {mode === "create" ? (
          <Input className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400" type="password" placeholder="Dealer password" value={form.password} onChange={(e) => setValue("password", e.target.value)} />
        ) : null}
        <textarea
          className="min-h-28 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/10 md:col-span-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setValue("description", e.target.value)}
        />
        <div className="md:col-span-2">
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : mode === "create" ? "Register dealer" : "Save changes"}</Button>
        </div>
      </form>
    </div>
  );
}
