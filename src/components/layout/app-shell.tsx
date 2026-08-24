import { Bell, ChevronDown, HelpCircle } from "lucide-react";
import Link from "next/link";
import { AppNavigation } from "./app-navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)]">
      <aside className="hidden border-r border-border bg-surface lg:fixed lg:inset-y-0 lg:flex lg:w-[var(--sidebar-width)] lg:flex-col">
        <Brand />
        <div className="px-3 pb-3">
          <button className="flex w-full items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 text-left shadow-[var(--shadow-sm)] transition hover:border-[var(--border-strong)] hover:bg-surface-subtle">
            <span className="grid size-8 place-items-center rounded-md bg-accent-soft text-xs font-semibold text-accent">SM</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">Museum workspace</span>
              <span className="block truncate text-xs text-muted">Organization</span>
            </span>
            <ChevronDown aria-hidden="true" className="size-4 text-muted" />
          </button>
        </div>
        <AppNavigation />
        <div className="mt-auto border-t border-border p-3">
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface-subtle hover:text-foreground" href="mailto:support@seemuseums.com">
            <HelpCircle aria-hidden="true" className="size-4" /> Help & support
          </a>
          <button className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition hover:bg-surface-subtle">
            <span className="grid size-8 place-items-center rounded-full bg-[#27322f] text-xs font-semibold text-white">A</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">Account</span><span className="block truncate text-xs text-muted">View profile</span></span>
          </button>
        </div>
      </aside>

      <div className="min-w-0 lg:col-start-2">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur lg:px-8">
          <div className="lg:hidden"><Brand compact /></div>
          <div className="hidden min-w-0 sm:block"><p className="truncate text-sm font-medium">Museum workspace</p><p className="text-xs text-muted">Collection operations</p></div>
          <button aria-label="Notifications" className="relative grid size-9 place-items-center rounded-lg border border-border bg-surface text-muted transition hover:bg-surface-subtle hover:text-foreground">
            <Bell aria-hidden="true" className="size-4" /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-accent" />
          </button>
        </header>
        <main className="mx-auto w-full max-w-[100rem] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 lg:pb-10">{children}</main>
        <div className="lg:hidden"><AppNavigation mobile /></div>
      </div>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className={`flex items-center gap-2.5 ${compact ? "" : "h-20 px-5"}`}>
      <span className="grid size-8 place-items-center rounded-lg bg-[#1c2825] text-sm font-bold tracking-tight text-white">S</span>
      <span className="text-[0.95rem] font-semibold tracking-[-0.02em]">SeeMuseums</span>
    </Link>
  );
}
