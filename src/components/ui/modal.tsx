"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

export function Modal({ open, title, description, onClose, children }: { open: boolean; title: string; description?: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose, open]);
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-[#101614]/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section role="dialog" aria-modal="true" aria-labelledby="modal-title" className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-xl bg-surface p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><h2 id="modal-title" className="text-lg font-semibold">{title}</h2>{description && <p className="mt-1 text-sm text-muted">{description}</p>}</div><button type="button" aria-label="Close dialog" onClick={onClose} className="grid size-8 place-items-center rounded-lg text-muted hover:bg-surface-subtle"><X className="size-4" /></button></div><div className="mt-6">{children}</div></section></div>;
}
