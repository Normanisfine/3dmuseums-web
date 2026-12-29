"use client";

import { Archive, ArchiveRestore, ArrowRight, Box, FolderKanban } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { useArtifacts } from "@/features/artifacts/api";
import { useOrganization } from "@/features/organizations/organization-context";
import { useProjects } from "@/features/projects/api";
import { formatDate } from "@/lib/format";

export default function DashboardPage() {
  const { activeOrganization } = useOrganization();
  const projects = useProjects();
  const artifacts = useArtifacts();
  const archivedProjects = useProjects("", 1, true);
  const archivedArtifacts = useArtifacts("", 1, "", true);
  const summary = [
    { label: "Active projects", icon: FolderKanban, query: projects, href: "/projects" },
    { label: "Active artifacts", icon: Box, query: artifacts, href: "/artifacts" },
    {
      label: "Archived projects",
      icon: Archive,
      query: archivedProjects,
      href: "/projects?status=archived",
    },
    {
      label: "Archived artifacts",
      icon: ArchiveRestore,
      query: archivedArtifacts,
      href: "/artifacts?status=archived",
    },
  ];
  const recent = projects.data?.results.slice(0, 5);
  const hasProjects = Boolean(recent?.length);
  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title={activeOrganization?.name ?? "Dashboard"}
        description="Artifact counts include only active projects."
      />
      <section aria-label="Workspace summary" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summary.map(({ label, icon: Icon, query, href }) => (
          <article
            key={label}
            className="relative rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-sm)] transition hover:border-[var(--border-strong)] sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm text-muted">{label}</h2>
              <Icon aria-hidden="true" className="hidden size-4 shrink-0 text-muted sm:block" />
            </div>
            {query.isError ? (
              <button onClick={() => query.refetch()} className="mt-4 text-sm text-accent">
                Retry {label.toLowerCase()}
              </button>
            ) : (
              <Link
                href={href}
                className="mt-4 flex items-center justify-between text-2xl font-semibold tracking-tight after:absolute after:inset-0"
                aria-label={label + ", " + (query.data?.count ?? "loading")}
              >
                {query.data?.count ?? "…"}
                <ArrowRight aria-hidden="true" className="size-4 text-accent" />
              </Link>
            )}
          </article>
        ))}
      </section>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.55fr)]">
        <section
          aria-labelledby="recent-projects-title"
          className="min-w-0 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-projects-title" className="text-sm font-semibold">
              Recent projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent"
            >
              View all <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
          {projects.isPending ? (
            <p role="status" className="text-sm text-muted">
              Loading projects…
            </p>
          ) : projects.isError ? (
            <p role="alert" className="text-sm text-muted">
              {projects.error.message}
            </p>
          ) : !hasProjects ? (
            <EmptyState
              icon={FolderKanban}
              title="No active projects"
              description="Create a project or restore one from the archive."
            />
          ) : (
            <ul className="divide-y divide-border">
              {recent?.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projects/${project.id}`}
                    className="group flex items-center gap-3 py-4 text-sm"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                      <FolderKanban className="size-4" aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="truncate font-medium group-hover:text-accent">
                        {project.name}
                      </span>
                      <span className="shrink-0 text-xs text-muted">
                        Updated {formatDate(project.updated_at)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <aside className="rounded-xl border border-border bg-[#1c2825] p-6 text-white shadow-[var(--shadow-sm)]">
          <span className="grid size-10 place-items-center rounded-lg bg-white/10">
            <ArchiveRestore aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-8 text-xl font-semibold tracking-[-0.03em]">
            {hasProjects ? "Find an archived artifact" : "Organize your collection"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/80">
            {hasProjects
              ? "If the project was archived too, restore it first. Then you can open the artifact and restore it separately."
              : "Start a project for a collection, then add the objects and their catalog details."}
          </p>
          <Link
            href={hasProjects ? "/artifacts?status=archived" : "/projects"}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium"
          >
            {hasProjects ? "View archived artifacts" : "Open projects"}{" "}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </aside>
      </div>
    </>
  );
}
