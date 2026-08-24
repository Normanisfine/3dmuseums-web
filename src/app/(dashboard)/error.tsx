"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div className="max-w-md"><span className="mx-auto grid size-12 place-items-center rounded-xl bg-[#f9e8e5] text-[var(--danger)]"><AlertTriangle aria-hidden="true" className="size-5" /></span><h1 className="mt-4 text-lg font-semibold">We couldn’t load this page</h1><p className="mt-2 text-sm leading-6 text-muted">Try again. If the problem continues, contact your workspace administrator.</p><button onClick={reset} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#1c2825] px-4 text-sm font-medium text-white"><RotateCcw aria-hidden="true" className="size-4" />Try again</button></div>
    </div>
  );
}
