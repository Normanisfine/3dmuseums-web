import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="grid min-h-64 place-items-center rounded-xl border border-dashed border-[var(--border-strong)] bg-surface px-6 py-12 text-center">
      <div className="max-w-md">
        <span className="mx-auto mb-4 grid size-11 place-items-center rounded-xl bg-surface-subtle text-muted"><Icon aria-hidden="true" className="size-5" /></span>
        <h2 className="text-sm font-semibold">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}
