import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

export function TextField({ id, label, registration, error, placeholder }: { id: string; label: string; registration: UseFormRegisterReturn; error?: FieldError; placeholder?: string }) {
  return <label className="block text-sm font-medium" htmlFor={id}>{label}<input id={id} {...registration} placeholder={placeholder} aria-invalid={Boolean(error)} className="mt-2 h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm placeholder:text-muted" />{error && <span className="mt-1 block text-xs text-[var(--danger)]">{error.message}</span>}</label>;
}

export function TextAreaField({ id, label, registration, error, placeholder }: { id: string; label: string; registration: UseFormRegisterReturn; error?: FieldError; placeholder?: string }) {
  return <label className="block text-sm font-medium" htmlFor={id}>{label}<textarea id={id} {...registration} placeholder={placeholder} aria-invalid={Boolean(error)} rows={4} className="mt-2 w-full resize-y rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted" />{error && <span className="mt-1 block text-xs text-[var(--danger)]">{error.message}</span>}</label>;
}
