"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { throwApiError } from "@/api/errors";
import type { components } from "@/api/generated/schema";
import { queryKeys } from "@/api/query-keys";
import { useOrganization } from "@/features/organizations/organization-context";

export type Project = components["schemas"]["Project"];
export type ProjectWrite = components["schemas"]["ProjectWriteRequest"];
export type ProjectUpdate = components["schemas"]["PatchedProjectWriteRequest"];

export function useProjects(search = "", page = 1) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useQuery({ queryKey: queryKeys.projects(organizationId, search, page), enabled: Boolean(organizationId), queryFn: async () => { const { data, error, response } = await apiClient.GET("/api/v1/projects", { params: { header: { "X-Organization-ID": organizationId }, query: { archived_at__isnull: true, ordering: "-updated_at", page, page_size: 12, search: search || undefined } } }); if (error) throwApiError(error, response); return data; } });
}

export function useProject(projectId: string) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useQuery({ queryKey: queryKeys.project(organizationId, projectId), enabled: Boolean(organizationId), queryFn: async () => { const { data, error, response } = await apiClient.GET("/api/v1/projects/{project_id}", { params: { header: { "X-Organization-ID": organizationId }, path: { project_id: projectId } } }); if (error) throwApiError(error, response); return data; } });
}

export function useCreateProject() {
  const { activeOrganization } = useOrganization(); const queryClient = useQueryClient(); const organizationId = activeOrganization?.id ?? "";
  return useMutation({ mutationFn: async (body: ProjectWrite) => { const { data, error, response } = await apiClient.POST("/api/v1/projects", { params: { header: { "X-Organization-ID": organizationId } }, body }); if (error) throwApiError(error, response); return data; }, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects", organizationId] }) });
}

export function useUpdateProject(projectId: string) {
  const { activeOrganization } = useOrganization(); const queryClient = useQueryClient(); const organizationId = activeOrganization?.id ?? "";
  return useMutation({ mutationFn: async (body: ProjectUpdate) => { const { data, error, response } = await apiClient.PATCH("/api/v1/projects/{project_id}", { params: { header: { "X-Organization-ID": organizationId }, path: { project_id: projectId } }, body }); if (error) throwApiError(error, response); return data; }, onSuccess: (project) => { queryClient.setQueryData(queryKeys.project(organizationId, projectId), project); return queryClient.invalidateQueries({ queryKey: ["projects", organizationId] }); } });
}

export function useArchiveProject(projectId: string) {
  const { activeOrganization } = useOrganization(); const queryClient = useQueryClient(); const organizationId = activeOrganization?.id ?? "";
  return useMutation({ mutationFn: async () => { const { error, response } = await apiClient.DELETE("/api/v1/projects/{project_id}", { params: { header: { "X-Organization-ID": organizationId }, path: { project_id: projectId } } }); if (error) throwApiError(error, response); }, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects", organizationId] }) });
}
