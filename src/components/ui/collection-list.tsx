"use client";

import { RefreshCw, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { collectionUrl, pageSize, type CollectionFilters } from "@/lib/collection";

type Props = { path: "/projects" | "/artifacts"; filters: CollectionFilters };
const control =
  "inline-flex h-10 justify-center items-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-surface-subtle";

export function CollectionToolbar({
  path,
  filters,
  children,
}: Props & { children?: React.ReactNode }) {
  const router = useRouter();
  const noun = path.slice(1);
  const label = "Search " + noun;
  return (
    <>
      <nav
        aria-label={noun + " status"}
        className="mb-4 inline-flex rounded-lg border border-border bg-surface p-1 text-sm font-medium"
      >
        {[false, true].map((archived) => {
          const current = archived === Boolean(filters.archived);
          return (
            <Link
              key={String(archived)}
              href={collectionUrl(path, { ...filters, archived, page: 1 })}
              aria-current={current ? "page" : undefined}
              className={
                "inline-flex h-10 items-center rounded-md px-4 " +
                (current
                  ? "bg-accent-soft text-[var(--accent-strong)]"
                  : "text-muted hover:bg-surface-subtle")
              }
            >
              {archived ? "Archived" : "Active"}
            </Link>
          );
        })}
      </nav>
      <form
        key={collectionUrl(path, filters)}
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          router.push(
            collectionUrl(path, {
              ...filters,
              page: 1,
              search: String(data.get("search") ?? "").trim(),
              project: String(data.get("project") ?? ""),
            }),
          );
        }}
        className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-3 shadow-[var(--shadow-sm)]"
      >
        <label className="relative min-w-0 flex-[1_1_12rem]">
          <span className="sr-only">{label}</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            name="search"
            defaultValue={filters.search}
            placeholder={label}
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm"
          />
        </label>
        {children}
        <button className={control}>{children ? "Apply" : "Search"}</button>
      </form>
    </>
  );
}

export function ListFailure({
  path,
  filters,
  message,
  retry,
}: Props & { message: string; retry: () => void }) {
  return (
    <div
      role="alert"
      className="grid min-h-64 place-items-center rounded-xl border border-border bg-surface text-center"
    >
      <div>
        <RefreshCw aria-hidden="true" className="mx-auto size-5 text-muted" />
        <p className="mt-3 font-semibold">Couldn’t load {path.slice(1)}</p>
        <p className="mt-2 mb-4 text-sm text-muted">{message}</p>
        <button onClick={retry} className={control}>
          Try again
        </button>
        {filters.page > 1 && (
          <Link
            className="ml-4 text-sm font-medium text-accent"
            href={collectionUrl(path, { ...filters, page: 1 })}
          >
            First page
          </Link>
        )}
      </div>
    </div>
  );
}

export function Pagination({ path, filters, count }: Props & { count: number }) {
  const pages = Math.ceil(count / pageSize);
  const { page } = filters;
  if (pages <= 1) return null;
  function item(label: string, target: number) {
    return target < 1 || target > pages ? (
      <span aria-disabled="true" className={control + " opacity-40"}>
        {label}
      </span>
    ) : (
      <Link className={control} href={collectionUrl(path, { ...filters, page: target })}>
        {label}
      </Link>
    );
  }
  return (
    <nav
      aria-label={path.slice(1) + " pages"}
      className="mt-6 flex items-center justify-between gap-1"
    >
      {item("Previous", page - 1)}
      <span className="text-center text-sm text-muted">
        Page {page} of {pages}
      </span>
      {item("Next", page + 1)}
    </nav>
  );
}
