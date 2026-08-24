import { SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-dvh place-items-center bg-background px-6 text-center"><div><span className="mx-auto grid size-12 place-items-center rounded-xl bg-surface-subtle text-muted"><SearchX aria-hidden="true" className="size-5" /></span><p className="mt-5 text-xs font-semibold uppercase tracking-widest text-accent">404</p><h1 className="mt-2 text-2xl font-semibold tracking-tight">Page not found</h1><p className="mt-2 text-sm text-muted">The page may have moved or no longer exists.</p><Link href="/dashboard" className="mt-6 inline-flex h-10 items-center rounded-lg bg-[#1c2825] px-4 text-sm font-medium text-white">Return to dashboard</Link></div></main>;
}
