"use client";

import { Archive, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { RouteSkeleton } from "@/components/feedback/route-skeleton";
import { PageHeader, PrimaryAction } from "@/components/layout/page-header";
import { formatDate } from "@/lib/format";
import { useProject, useProjectOptions } from "@/features/projects/api";
import { useArtifacts } from "./api";
import { ArtifactForm } from "./artifact-form";

import { CollectionToolbar, ListFailure, Pagination } from "@/components/ui/collection-list";
import type { CollectionFilters } from "@/lib/collection";

export function ArtifactList(filters: CollectionFilters) {
  const { search, page, archived = false, project = "" } = filters;
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const query = useArtifacts(search, page, project, archived);
  const projects = useProjectOptions();
  const loaded = projects.data ?? [];
  const selected = useProject(
    projects.hasNextPage && !loaded.some((item) => item.id === project) ? project : "",
  );
  const options = selected.data && !selected.data.archived_at ? [selected.data, ...loaded] : loaded;
  const canCreate = options.length > 0 && !selected.isFetching;
  const moreProjects = projects.hasNextPage && (
    <button
      type="button"
      disabled={projects.isFetchingNextPage}
      className="text-sm font-medium text-accent"
      onClick={() => projects.fetchNextPage()}
    >
      Load more projects
    </button>
  );
  const filtered = Boolean(search || project);
  return (
    <>
      <PageHeader
        title="Artifacts"
        description={
          archived
            ? "Only artifacts from active projects appear here."
            : "Manage cultural objects and the metadata associated with each capture."
        }
        action={
          archived ? (
            <Link
              href="/projects?status=archived"
              className="shrink-0 text-sm font-medium text-accent"
            >
              View archived projects
            </Link>
          ) : (
            <PrimaryAction icon={Plus} disabled={!canCreate} onClick={() => setCreating(true)}>
              New artifact
            </PrimaryAction>
          )
        }
      />
      <CollectionToolbar path="/artifacts" filters={filters}>
        <select
          aria-label="Filter by project"
          name="project"
          key={project + String(options.some((option) => option.id === project))}
          defaultValue={project}
          className="h-10 min-w-0 flex-[1_1_12rem] rounded-lg border border-border bg-surface px-3 text-sm sm:max-w-56"
        >
          <option value="">All projects</option>
          {project && !options.some((option) => option.id === project) && (
            <option value={project}>Selected project</option>
          )}
          {options.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        {moreProjects}
      </CollectionToolbar>
      {projects.isError && (
        <p role="alert" className="mb-4 text-sm">
          Couldn’t load projects.{" "}
          <button className="text-accent" onClick={() => projects.refetch()}>
            Try again
          </button>
        </p>
      )}
      {query.isPending ? (
        <RouteSkeleton />
      ) : query.isError ? (
        <ListFailure
          path="/artifacts"
          filters={filters}
          message={query.error.message}
          retry={() => query.refetch()}
        />
      ) : query.data.results.length === 0 ? (
        <EmptyState
          icon={Archive}
          title={
            filtered
              ? "No matching artifacts"
              : archived
                ? "No archived artifacts"
                : "No artifacts yet"
          }
          description={
            filtered
              ? "Try changing your filters."
              : archived
                ? "Archived artifacts will appear here."
                : projects.isSuccess && !canCreate
                  ? "Create or restore a project before adding an artifact."
                  : "Add an artifact to begin documenting your collection."
          }
          action={
            !archived &&
            !filtered &&
            canCreate && (
              <PrimaryAction onClick={() => setCreating(true)}>Create artifact</PrimaryAction>
            )
          }
        />
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-sm)]">
            <div className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_6rem] gap-4 border-b border-border bg-surface-subtle px-5 py-3 text-xs font-medium text-muted sm:grid">
              <span>Artifact</span>
              <span>Type</span>
              <span>Location</span>
              <span>{archived ? "Archived" : "Updated"}</span>
            </div>
            {query.data.results.map((artifact) => (
              <Link
                key={artifact.id}
                href={`/artifacts/${artifact.id}`}
                className="grid wrap-anywhere gap-2 border-b border-border px-5 py-4 last:border-0 hover:bg-surface-subtle sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_6rem] sm:items-center sm:gap-4"
              >
                <span className="font-medium">{artifact.name}</span>
                <span className="text-sm text-muted">{artifact.object_type || "—"}</span>
                <span className="text-sm text-muted">{artifact.location || "—"}</span>
                <span className="text-xs text-muted">
                  <span className="sm:hidden">{archived ? "Archived " : "Updated "}</span>
                  {formatDate(artifact.archived_at ?? artifact.updated_at)}
                </span>
              </Link>
            ))}
          </div>
          <Pagination path="/artifacts" filters={filters} count={query.data.count} />
        </>
      )}
      {!archived && creating && (
        <ArtifactForm
          open
          projects={options}
          moreProjects={moreProjects}
          initialProject={options.some((option) => option.id === project) ? project : ""}
          key={project}
          onClose={() => setCreating(false)}
          onCreated={(id) => router.push(`/artifacts/${id}`)}
        />
      )}
    </>
  );
}
