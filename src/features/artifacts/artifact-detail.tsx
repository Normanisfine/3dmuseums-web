"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { ArchiveAction, RestoreNotice } from "@/components/ui/archive-actions";
import { RouteSkeleton } from "@/components/feedback/route-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { TextAreaField, TextField } from "@/components/ui/form-controls";
import { formatDate } from "@/lib/format";
import { useArtifactVisibility, useArtifact, useUpdateArtifact } from "./api";

const schema = z.object({
  name: z.string().trim().min(1, "Artifact name is required.").max(255),
  material: z.string().trim().max(255),
  object_type: z.string().trim().max(255),
  location: z.string().trim().max(255),
  era: z.string().trim().max(255),
  description: z.string().trim().max(4000),
});
type Fields = z.infer<typeof schema>;

export function ArtifactDetail({ artifactId }: { artifactId: string }) {
  const router = useRouter();
  const query = useArtifact(artifactId);
  const update = useUpdateArtifact(artifactId);
  const visibility = useArtifactVisibility(artifactId);
  const form = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      material: "",
      object_type: "",
      location: "",
      era: "",
      description: "",
    },
  });
  useEffect(() => {
    if (query.data)
      form.reset({
        name: query.data.name,
        material: query.data.material,
        object_type: query.data.object_type,
        location: query.data.location,
        era: query.data.era,
        description: query.data.description,
      });
  }, [form, query.data]);
  if (query.isPending) return <RouteSkeleton />;
  if (query.isError)
    return (
      <div role="alert" className="rounded-xl border border-border bg-surface p-8 text-center">
        <h1 className="font-semibold">Artifact unavailable</h1>
        <p className="mt-2 text-sm text-muted">{query.error.message}</p>
        <button
          onClick={() => router.push("/artifacts")}
          className="mt-5 rounded-lg border border-border px-4 py-2 text-sm"
        >
          Back to artifacts
        </button>
      </div>
    );
  const artifact = query.data;
  const locked = Boolean(artifact.archived_at || artifact.project_archived_at);
  return (
    <>
      <PageHeader
        eyebrow="Artifact"
        title={artifact.name}
        description={`Created ${formatDate(artifact.created_at)} · Updated ${formatDate(artifact.updated_at)}`}
      />
      <RestoreNotice
        kind="artifact"
        archivedAt={artifact.archived_at}
        lockedProject={artifact.project_archived_at ? artifact.project : undefined}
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
            <h2 className="text-sm font-semibold">Artifact metadata</h2>
            <TextField
              id="artifact-name"
              label="Name"
              registration={form.register("name")}
              error={form.formState.errors.name}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="artifact-type"
                label="Object type"
                registration={form.register("object_type")}
                error={form.formState.errors.object_type}
              />
              <TextField
                id="artifact-material"
                label="Material"
                registration={form.register("material")}
                error={form.formState.errors.material}
              />
              <TextField
                id="artifact-era"
                label="Era"
                registration={form.register("era")}
                error={form.formState.errors.era}
              />
              <TextField
                id="artifact-location"
                label="Location"
                registration={form.register("location")}
                error={form.formState.errors.location}
              />
            </div>
            <TextAreaField
              id="artifact-description"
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
                    Artifact saved.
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
          <h2 className="text-sm font-semibold">Record details</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-xs text-muted">Project</dt>
              <dd className="mt-1">
                <Link href={`/projects/${artifact.project}`} className="font-medium text-accent">
                  Open parent project
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Capture sets</dt>
              <dd className="mt-1 text-muted">Deferred to the upload phase</dd>
            </div>
          </dl>
          {!locked && (
            <ArchiveAction
              kind="artifact"
              pending={visibility.isPending || update.isPending}
              error={visibility.error}
              onAction={() =>
                visibility.mutate("archive", { onSuccess: () => router.push("/artifacts") })
              }
            />
          )}
        </aside>
      </div>
    </>
  );
}
