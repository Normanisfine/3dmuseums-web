import { Bell, Building2, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

const sections = [
  { icon: UserRound, title: "Account", description: "Personal details and authentication preferences" },
  { icon: Building2, title: "Organization", description: "Workspace profile, members, and permissions" },
  { icon: Bell, title: "Notifications", description: "Email and in-app activity preferences" },
];

export default function SettingsPage() {
  return (
    <><PageHeader title="Settings" description="Manage your account and organization preferences." /><div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-sm)]">{sections.map(({ icon: Icon, title, description }, index) => <button key={title} disabled className={`flex w-full cursor-not-allowed items-center gap-4 px-5 py-5 text-left opacity-75 sm:px-6 ${index ? "border-t border-border" : ""}`}><span className="grid size-10 place-items-center rounded-lg bg-surface-subtle text-muted"><Icon aria-hidden="true" className="size-4" /></span><span className="min-w-0"><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs text-muted">{description}</span></span><span className="ml-auto text-xs text-muted">API pending</span></button>)}</div></>
  );
}
