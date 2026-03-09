"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { createSellMyCarLead } from "@/lib/api";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  regPlate: z.string().min(2),
  mileage: z.string().min(1),
  condition: z.string().min(3),
  notes: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export default function SellMyCarPage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", regPlate: "", mileage: "", condition: "", notes: "" }
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await createSellMyCarLead(values);
    alert("Lead submitted");
    form.reset();
  });

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Sell my car</h1>
      <p className="text-slate-600">Submit your vehicle details and a dealer will contact you.</p>
      <form onSubmit={onSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        <Input placeholder="Name" {...form.register("name")} />
        <Input placeholder="Email" {...form.register("email")} />
        <Input placeholder="Phone" {...form.register("phone")} />
        <Input placeholder="Registration" {...form.register("regPlate")} />
        <Input placeholder="Mileage" {...form.register("mileage")} />
        <Input placeholder="Condition" {...form.register("condition")} />
        <Input placeholder="Notes (optional)" {...form.register("notes")} />
        <Button type="submit" className="w-full">
          Submit lead
        </Button>
      </form>
    </div>
  );
}
