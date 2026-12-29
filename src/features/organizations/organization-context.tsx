"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, RefreshCw } from "lucide-react";
import { Fragment, createContext, useCallback, useContext, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { apiClient } from "@/api/client";
import { throwApiError } from "@/api/errors";
import type { components } from "@/api/generated/schema";
import { queryKeys } from "@/api/query-keys";
import { RouteSkeleton } from "@/components/feedback/route-skeleton";

type Organization = components["schemas"]["Organization"];
type OrganizationContextValue = { organizations: Organization[]; activeOrganization: Organization | null; setActiveOrganizationId: (id: string) => void; isPending: boolean };
const OrganizationContext = createContext<OrganizationContextValue | null>(null);

async function listOrganizations() {
  const { data, error, response } = await apiClient.GET("/api/v1/organizations", { params: { query: { page_size: 100, ordering: "name" } } });
  if (error) throwApiError(error, response);
  return data;
}

const organizationKey = "seemuseums.organization.v1";

export function OrganizationProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState(() => {
    if (typeof window === "undefined") return "";
    try {
      return sessionStorage.getItem(organizationKey) ?? "";
    } catch {
      return "";
    }
  });
  const selectOrganization = useCallback((id: string) => {
    setActiveId(id);
    try {
      sessionStorage.setItem(organizationKey, id);
    } catch {
      // Private browsing can restrict storage. The in-memory selection still works.
    }
  }, []);
  const organizationsQuery = useQuery({ queryKey: queryKeys.organizations, queryFn: listOrganizations });
  const organizations = useMemo(() => organizationsQuery.data?.results ?? [], [organizationsQuery.data]);

  const selectedId = organizations.some((organization) => organization.id === activeId) ? activeId : organizations[0]?.id;
  const value = useMemo(() => ({ organizations, activeOrganization: organizations.find((organization) => organization.id === selectedId) ?? null, setActiveOrganizationId: selectOrganization, isPending: organizationsQuery.isPending }), [organizations, organizationsQuery.isPending, selectedId, selectOrganization]);
  return <OrganizationContext.Provider value={value}>{children}</OrganizationContext.Provider>;
}

export function useOrganization() {
  const value = useContext(OrganizationContext);
  if (!value) throw new Error("useOrganization must be used within OrganizationProvider");
  return value;
}

export function OrganizationSwitcher() {
  const { organizations, activeOrganization, setActiveOrganizationId, isPending } = useOrganization();
  return (
    <label className="block rounded-lg border border-border bg-surface px-2 lg:px-3 py-2 shadow-[var(--shadow-sm)]">
      <span className="hidden lg:block text-[0.65rem] font-semibold uppercase tracking-wider text-muted">Organization</span>
      <select aria-label="Active organization" disabled={isPending || !organizations.length} value={activeOrganization?.id ?? ""} onChange={(event) => setActiveOrganizationId(event.target.value)} className="lg:mt-0.5 w-full truncate bg-transparent text-sm font-medium disabled:text-muted">
        {!organizations.length && <option value="">No organization</option>}
        {organizations.map((organization) => <option key={organization.id} value={organization.id}>{organization.name}</option>)}
      </select>
    </label>
  );
}

export function OrganizationGate({ children }: { children: React.ReactNode }) {
  const organizationsQuery = useQuery({ queryKey: queryKeys.organizations, queryFn: listOrganizations });
  const { activeOrganization } = useOrganization();
  if (organizationsQuery.isPending) return <RouteSkeleton />;
  if (organizationsQuery.isError) return <div className="grid min-h-96 place-items-center text-center"><div><RefreshCw className="mx-auto size-6 text-muted" /><h1 className="mt-4 font-semibold">Workspace unavailable</h1><p className="mt-2 text-sm text-muted">{organizationsQuery.error.message}</p><button onClick={() => organizationsQuery.refetch()} className="mt-5 rounded-lg bg-[#1c2825] px-4 py-2 text-sm font-medium text-white">Try again</button></div></div>;
  if (!activeOrganization) return <CreateOrganization />;
  return <Fragment key={activeOrganization.id}>{children}</Fragment>;
}

const organizationSchema = z.object({ name: z.string().trim().min(2, "Enter at least 2 characters.").max(255) });
type OrganizationFields = z.infer<typeof organizationSchema>;

function CreateOrganization() {
  const queryClient = useQueryClient();
  const { setActiveOrganizationId } = useOrganization();
  const form = useForm<OrganizationFields>({ resolver: zodResolver(organizationSchema), defaultValues: { name: "" } });
  const mutation = useMutation({ mutationFn: async (values: OrganizationFields) => { const { data, error, response } = await apiClient.POST("/api/v1/organizations", { body: values }); if (error) throwApiError(error, response); return data; }, onSuccess: async (organization) => { await queryClient.invalidateQueries({ queryKey: queryKeys.organizations }); setActiveOrganizationId(organization.id); } });
  return (
    <div className="grid min-h-[65vh] place-items-center"><form onSubmit={form.handleSubmit((values) => mutation.mutate(values))} className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-sm)]"><span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent"><Building2 className="size-5" /></span><h1 className="mt-5 text-xl font-semibold">Create your organization</h1><p className="mt-2 text-sm leading-6 text-muted">Projects, artifacts, credits, and storage belong to an organization.</p><label className="mt-6 block text-sm font-medium" htmlFor="organization-name">Organization name</label><input id="organization-name" {...form.register("name")} className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm" autoFocus />{form.formState.errors.name && <p className="mt-1 text-xs text-[var(--danger)]">{form.formState.errors.name.message}</p>}{mutation.isError && <p role="alert" className="mt-3 text-sm text-[var(--danger)]">{mutation.error.message}</p>}<button disabled={mutation.isPending} className="mt-6 h-10 w-full rounded-lg bg-[#1c2825] text-sm font-medium text-white disabled:opacity-50">{mutation.isPending ? "Creating…" : "Create organization"}</button></form></div>
  );
}
