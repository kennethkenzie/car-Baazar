"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { FiltersSidebar, FilterValue } from "./FiltersSidebar";

export function FiltersDrawer({
  open,
  onOpenChange,
  value,
  modelOptions,
  makeOptions,
  onChange,
  onReset,
  onSave
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: FilterValue;
  modelOptions: string[];
  makeOptions: string[];
  onChange: (next: Partial<FilterValue>) => void;
  onReset: () => void;
  onSave: () => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 md:hidden" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-[92vw] overflow-y-auto bg-white p-4 md:hidden">
          <div className="mb-3 flex items-center justify-between">
            <Dialog.Title className="font-semibold">Filters</Dialog.Title>
            <Dialog.Close aria-label="Close">
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>
          <FiltersSidebar
            value={value}
            makeOptions={makeOptions}
            modelOptions={modelOptions}
            onChange={onChange}
            onReset={onReset}
            onSave={onSave}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
