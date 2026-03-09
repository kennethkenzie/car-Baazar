"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "./Button";
import { Input } from "./Input";
import { createEnquiry } from "@/lib/api";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  message: z.string().min(10)
});

type FormValues = z.infer<typeof schema>;

export function EnquiryModal({ vehicleId, dealerId }: { vehicleId: string; dealerId: string }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", message: "" }
  });

  const submit = form.handleSubmit(async (values) => {
    await createEnquiry({ ...values, vehicleId, dealerId });
    form.reset();
    alert("Enquiry sent");
  });

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button className="w-full">Send enquiry</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-start justify-between">
            <Dialog.Title className="text-lg font-semibold">Enquire about this vehicle</Dialog.Title>
            <Dialog.Close asChild>
              <button className="rounded-md p-1 hover:bg-slate-100" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>
          <form onSubmit={submit} className="space-y-3">
            <Input placeholder="Your name" {...form.register("name")} />
            <Input placeholder="Email" {...form.register("email")} />
            <Input placeholder="Phone" {...form.register("phone")} />
            <Input placeholder="Message" {...form.register("message")} />
            <Button type="submit" className="w-full">
              Submit enquiry
            </Button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
