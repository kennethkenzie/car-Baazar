"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button";

export function Pagination({
  page,
  lastPage,
  onPageChange
}: {
  page: number;
  lastPage: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <Button variant="secondary" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page <= 1}>
        <ChevronLeft className="mr-1 h-4 w-4" /> Prev
      </Button>
      <span className="text-sm text-slate-600">
        Page {page} of {lastPage}
      </span>
      <Button variant="secondary" onClick={() => onPageChange(Math.min(lastPage, page + 1))} disabled={page >= lastPage}>
        Next <ChevronRight className="ml-1 h-4 w-4" />
      </Button>
    </div>
  );
}
