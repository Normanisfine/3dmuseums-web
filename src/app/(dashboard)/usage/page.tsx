import { ChartNoAxesColumn, Coins, HardDrive } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

export default function UsagePage() {
  return (
    <>
      <PageHeader title="Usage & credits" description="Review processing-credit activity and retained storage across your organization." />
      <div className="grid gap-4 lg:grid-cols-2">
        <UsageCard icon={Coins} title="Processing credits" unit="credits" />
        <UsageCard icon={HardDrive} title="Storage" unit="GB" />
      </div>
      <section className="mt-4 rounded-xl border border-border bg-surface shadow-[var(--shadow-sm)]">
        <div className="border-b border-border px-5 py-4 sm:px-6"><h2 className="text-sm font-semibold">Usage history</h2><p className="mt-1 text-xs text-muted">Credit and storage events will be listed here.</p></div>
        <div className="grid min-h-64 place-items-center px-6 text-center"><div><span className="mx-auto grid size-11 place-items-center rounded-xl bg-surface-subtle text-muted"><ChartNoAxesColumn aria-hidden="true" className="size-5" /></span><p className="mt-4 text-sm font-semibold">No usage data available</p><p className="mt-2 max-w-md text-sm leading-6 text-muted">Usage history will load through the generated platform API client.</p></div></div>
      </section>
    </>
  );
}

function UsageCard({ icon: Icon, title, unit }: { icon: typeof Coins; title: string; unit: string }) {
  return (
    <article className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6">
      <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-accent-soft text-accent"><Icon aria-hidden="true" className="size-4" /></span><h2 className="text-sm font-semibold">{title}</h2></div>
      <div className="mt-7 flex items-end justify-between gap-4"><p className="text-3xl font-semibold tracking-[-0.04em]">—</p><p className="text-xs text-muted">— {unit} available</p></div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-subtle"><div className="h-full w-0 rounded-full bg-accent" /></div>
      <p className="mt-3 text-xs text-muted">Waiting for organization usage data</p>
    </article>
  );
}
