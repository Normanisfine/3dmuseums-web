import type { LucideIcon } from "lucide-react";
import { Plus, Search } from "lucide-react";
import { EmptyState } from "./empty-state";
import { PageHeader, PrimaryAction } from "@/components/layout/page-header";

export function ResourceFoundation({ title, description, singular, icon, canCreate = true }: { title: string; description: string; singular: string; icon: LucideIcon; canCreate?: boolean }) {
  return (
    <>
      <PageHeader title={title} description={description} action={canCreate ? <PrimaryAction icon={Plus} disabled>New {singular}</PrimaryAction> : undefined} />
      <section aria-label={`${title} controls`} className="mb-4 flex items-center gap-3 rounded-xl border border-border bg-surface p-3 shadow-[var(--shadow-sm)]">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search {title.toLowerCase()}</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input disabled placeholder={`Search ${title.toLowerCase()}`} className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted disabled:cursor-not-allowed" />
        </label>
        <button disabled className="h-10 rounded-lg border border-border px-4 text-sm font-medium text-muted disabled:cursor-not-allowed">Filter</button>
      </section>
      <EmptyState icon={icon} title={`${title} are ready to connect`} description={`The ${title.toLowerCase()} view is prepared for the generated API client. Actions will become available when the backend OpenAPI contract is committed.`} />
    </>
  );
}
