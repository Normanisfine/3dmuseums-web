"use client";

import { Archive, Boxes, ChartNoAxesColumn, FolderKanban, LayoutDashboard, Settings, WandSparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/artifacts", label: "Artifacts", icon: Archive },
  { href: "/jobs", label: "Jobs", icon: WandSparkles },
  { href: "/assets", label: "Assets", icon: Boxes },
  { href: "/usage", label: "Usage", icon: ChartNoAxesColumn },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const items = mobile ? navigation.slice(0, 5) : navigation;

  return (
    <nav aria-label="Primary navigation" data-testid={mobile ? "mobile-navigation" : "desktop-navigation"} className={mobile ? "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur" : "flex-1 overflow-y-auto px-3 py-2"}>
      {!mobile && <p className="px-3 pb-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">Workspace</p>}
      <ul className={mobile ? "grid grid-cols-5" : "space-y-1"}>
        {items.map((item) => <NavItem key={item.href} {...item} active={pathname === item.href || pathname.startsWith(`${item.href}/`)} mobile={mobile} />)}
      </ul>
    </nav>
  );
}

function NavItem({ href, label, icon: Icon, active, mobile = false }: (typeof navigation)[number] & { active: boolean; mobile?: boolean }) {
  return (
    <li><Link href={href} aria-current={active ? "page" : undefined} className={mobile
      ? `flex flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[0.65rem] font-medium transition ${active ? "text-accent" : "text-muted hover:text-foreground"}`
      : `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-accent-soft text-accent" : "text-[var(--muted-strong)] hover:bg-surface-subtle hover:text-foreground"}`}>
      <Icon aria-hidden="true" className={mobile ? "size-[1.15rem]" : "size-4"} strokeWidth={active ? 2.2 : 1.8} /><span>{label}</span>
    </Link></li>
  );
}
