"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { ArchiveAction, RestoreNotice } from "@/components/ui/archive-actions";
import { RouteSkeleton } from "@/components/feedback/route-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { TextAreaField, TextField } from "@/components/ui/form-controls";
import { formatDate } from "@/lib/format";
import { useProjectVisibility, useProject, useUpdateProject } from "./api";

const schema = z.object({
  name: z.string().trim().min(1, "Project name is required.").max(255),
  description: z.string().trim().max(4000),
});
type Fields = z.infer<typeof schema>;

export function ProjectDetail({ projectId }: { projectId: string }) {
  const router = useRouter();
  const query = useProject(projectId);
  const update = useUpdateProject(projectId);
  const visibility = useProjectVisibility(projectId);
  const form = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", description: "" },
  });
  useEffect(() => {
    if (query.data) form.reset({ name: query.data.name, description: query.data.description });
  }, [form, query.data]);
  if (query.isPending) return <RouteSkeleton />;
  if (query.isError)
    return (
      <div role="alert" className="rounded-xl border border-border bg-surface p-8 text-center">
        <h1 className="font-semibold">Project unavailable</h1>
        <p className="mt-2 text-sm text-muted">{query.error.message}</p>
        <button
          onClick={() => router.push("/projects")}
          className="mt-5 rounded-lg border border-border px-4 py-2 text-sm"
        >
          Back to projects
        </button>
      </div>
    );
  const project = query.data;
  const locked = Boolean(project.archived_at);
  return (
    <>
      <PageHeader
        eyebrow="Project"
        title={project.name}
        description={`Created ${formatDate(project.created_at)} · Updated ${formatDate(project.updated_at)}`}
      />
      <RestoreNotice
        kind="project"
        archivedAt={project.archived_at}
        pending={visibility.isPending}
        error={visibility.error}
        onAction={() => visibility.mutate("restore")}
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <form
          onSubmit={form.handleSubmit((values) => {
            if (!locked) update.mutate(values);
          })}
          className="min-w-0 rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-sm)]"
        >
          <fieldset
            disabled={locked || visibility.isPending}
            className="min-w-0 space-y-5 disabled:text-[var(--muted-strong)]"
          >
            <h2 className="text-sm font-semibold">Project information</h2>
            <TextField
              id="project-name"
              label="Name"
              registration={form.register("name")}
              error={form.formState.errors.name}
            />
            <TextAreaField
              id="project-description"
              label="Description"
              registration={form.register("description")}
              error={form.formState.errors.description}
            />
            {!locked && (
              <>
                {update.isError && (
                  <p role="alert" className="text-sm text-[var(--danger)]">
                    {update.error.message}
                  </p>
                )}
                {!form.formState.isDirty && update.isSuccess && (
                  <p role="status" className="text-sm text-accent">
                    Project saved.
                  </p>
                )}
                <button
                  disabled={update.isPending}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1c2825] px-4 text-sm font-medium text-white disabled:opacity-50"
                >
                  <Save className="size-4" />
                  {update.isPending ? "Saving…" : "Save changes"}
                </button>
              </>
            )}
          </fieldset>
        </form>
        <aside className="h-fit rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-sm)]">
          <h2 className="text-sm font-semibold">Project details</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-xs text-muted">Artifacts</dt>
              <dd className="mt-1">
                {locked ? (
                  "Hidden until the project is restored"
                ) : (
                  <Link
                    href={`/artifacts?project=${project.id}`}
                    className="font-medium text-accent"
                  >
                    View project artifacts
                  </Link>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Tags</dt>
              <dd className="mt-1">
                {project.tags.length ? project.tags.map((tag) => tag.name).join(", ") : "None"}
              </dd>
            </div>
          </dl>
          {!locked && (
            <ArchiveAction
              kind="project"
              pending={visibility.isPending || update.isPending}
              error={visibility.error}
              onAction={() =>
                visibility.mutate("archive", { onSuccess: () => router.push("/projects") })
              }
            />
          )}
        </aside>
      </div>
    </>
  );
}
