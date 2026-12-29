import { Archive, ArchiveRestore } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatDate } from "@/lib/format";
import { PrimaryAction } from "@/components/layout/page-header";

type Props = {
  kind: "project" | "artifact";
  pending: boolean;
  error: Error | null;
  onAction: () => void;
};

export function RestoreNotice({
  kind,
  archivedAt,
  lockedProject,
  pending,
  error,
  onAction,
}: Props & { archivedAt: string | null; lockedProject?: string }) {
  if (!archivedAt && !lockedProject) return null;
  return (
    <section
      aria-label="Archive status"
      className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)]"
    >
      <div className="flex items-center gap-3">
        <Archive aria-hidden="true" className="size-5 shrink-0 text-muted" />
        <div>
          <h2 className="text-sm font-semibold">
            {archivedAt ? "Archived " + formatDate(archivedAt) : "Project archived"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {lockedProject
              ? "Restore the parent project first."
              : kind === "project"
                ? "Restoring brings back active artifacts. Separately archived artifacts stay archived."
                : "Restore this artifact to edit its metadata."}
          </p>
          {error && (
            <p className="mt-2 text-sm text-[var(--danger)]" role="alert">
              {error.message}
            </p>
          )}
        </div>
      </div>
      {lockedProject ? (
        <Link className="text-sm font-medium text-accent" href={`/projects/${lockedProject}`}>
          View archived project
        </Link>
      ) : (
        <PrimaryAction icon={ArchiveRestore} disabled={pending} onClick={onAction}>
          {pending ? "Restoring…" : "Restore " + kind}
        </PrimaryAction>
      )}
    </section>
  );
}

export function ArchiveAction({ kind, pending, error, onAction }: Props) {
  const [confirming, setConfirming] = useState(false);
  return (
    <div className="mt-6 border-t border-border pt-5">
      {confirming ? (
        <>
          <p className="text-sm">
            {kind === "project"
              ? "Archive this project? Its artifacts will be hidden until you restore it."
              : "Archive this artifact? You can restore it from Archived."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={onAction}
              disabled={pending}
              className="rounded-lg bg-[var(--danger)] px-3 py-2 text-sm font-medium text-white"
            >
              {pending ? "Archiving…" : "Confirm archive"}
            </button>
            <button
              disabled={pending}
              onClick={() => setConfirming(false)}
              className="rounded-lg border border-border px-3 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <button
          disabled={pending}
          onClick={() => setConfirming(true)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--danger)]"
        >
          <Archive aria-hidden="true" className="size-4" />
          Archive {kind}
        </button>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-[var(--danger)]">
          {error.message}
        </p>
      )}
    </div>
  );
}
