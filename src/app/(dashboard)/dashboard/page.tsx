import { ArrowRight, Box, FolderKanban, HardDrive, Sparkles, UploadCloud } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";

const summary = [
  { label: "Active projects", icon: FolderKanban },
  { label: "3D assets", icon: Box },
  { label: "Credits available", icon: Sparkles },
  { label: "Storage used", icon: HardDrive },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader eyebrow="Overview" title="Good morning" description="Keep track of collections, reconstruction activity, and workspace usage." />
      <section aria-label="Workspace summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map(({ label, icon: Icon }) => <article key={label} className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)]"><div className="flex items-center justify-between"><p className="text-sm text-muted">{label}</p><Icon aria-hidden="true" className="size-4 text-muted" /></div><p className="mt-5 text-2xl font-semibold tracking-tight" aria-label={`${label} unavailable`}>—</p><p className="mt-1 text-xs text-muted">Waiting for workspace data</p></article>)}
      </section>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.55fr)]">
        <section aria-labelledby="recent-projects-title" className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6">
          <div className="mb-5 flex items-center justify-between"><h2 id="recent-projects-title" className="text-sm font-semibold">Recent projects</h2><Link href="/projects" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-[var(--accent-strong)]">View all <ArrowRight aria-hidden="true" className="size-3.5" /></Link></div>
          <EmptyState icon={FolderKanban} title="No project data yet" description="Your recently updated collections will appear here after the workspace API is connected." />
        </section>
        <aside aria-labelledby="getting-started-title" className="rounded-xl border border-border bg-[#1c2825] p-6 text-white shadow-[var(--shadow-sm)]">
          <span className="grid size-10 place-items-center rounded-lg bg-white/10"><UploadCloud aria-hidden="true" className="size-5" /></span><p className="mt-8 text-xs font-medium text-white/60">Getting started</p><h2 id="getting-started-title" className="mt-2 text-xl font-semibold tracking-[-0.03em]">Build your first digital collection</h2><p className="mt-3 text-sm leading-6 text-white/65">Create a project, document an artifact, and add a capture when uploads become available.</p><Link href="/projects" className="mt-6 inline-flex items-center gap-2 text-sm font-medium">Open projects <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </aside>
      </div>
    </>
  );
}
