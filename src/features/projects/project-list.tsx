"use client";

import { FolderKanban, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { RouteSkeleton } from "@/components/feedback/route-skeleton";
import { PageHeader, PrimaryAction } from "@/components/layout/page-header";
import { formatDate } from "@/lib/format";
import { useProjects } from "./api";
import { ProjectForm } from "./project-form";

import { CollectionToolbar, ListFailure, Pagination } from "@/components/ui/collection-list";
import type { CollectionFilters } from "@/lib/collection";

export function ProjectList(filters: CollectionFilters) {
  const { search, page, archived = false } = filters;
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const query = useProjects(search, page, archived);

  const filtered = Boolean(search);
  return (
    <>
      <PageHeader
        title="Projects"
        description={
          archived
            ? "Restore a project to bring its active artifacts back to the library."
            : "Organize related museum artifacts into shared collections."
        }
        action={
          !archived && (
            <PrimaryAction icon={Plus} onClick={() => setCreating(true)}>
              New project
            </PrimaryAction>
          )
        }
      />

      <CollectionToolbar path="/projects" filters={filters} />

      {query.isPending ? (
        <RouteSkeleton />
      ) : query.isError ? (
        <ListFailure
          path="/projects"
          filters={filters}
          message={query.error.message}
          retry={() => query.refetch()}
        />
      ) : query.data.results.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title={
            filtered
              ? "No matching projects"
              : archived
                ? "No archived projects"
                : "No projects yet"
          }
          description={
            filtered
              ? "Try changing your filters."
              : archived
                ? "Archived projects will appear here."
                : "Create a project to start organizing museum artifacts."
          }
          action={
            !archived &&
            !filtered && (
              <PrimaryAction onClick={() => setCreating(true)}>Create project</PrimaryAction>
            )
          }
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {query.data.results.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group min-w-0 wrap-anywhere rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
                  <FolderKanban className="size-5" />
                </span>
                <h2 className="mt-5 font-semibold group-hover:text-accent">{project.name}</h2>
                <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-muted">
                  {project.description || "No description"}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
                  <span>{project.tags.length} tags</span>
                  <span>
                    {project.archived_at
                      ? "Archived " + formatDate(project.archived_at)
                      : "Updated " + formatDate(project.updated_at)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Pagination path="/projects" filters={filters} count={query.data.count} />
        </>
      )}
      {!archived && (
        <ProjectForm
          open={creating}
          onClose={() => setCreating(false)}
          onCreated={(id) => router.push(`/projects/${id}`)}
        />
      )}
    </>
  );
}
