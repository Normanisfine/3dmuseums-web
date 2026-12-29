"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { throwApiError } from "@/api/errors";
import type { components } from "@/api/generated/schema";
import { pageSize } from "@/lib/collection";
import { queryKeys } from "@/api/query-keys";
import { useOrganization } from "@/features/organizations/organization-context";

export type Project = components["schemas"]["Project"];
export type ProjectWrite = components["schemas"]["ProjectWriteRequest"];
export type ProjectUpdate = components["schemas"]["PatchedProjectWriteRequest"];

export function useProjects(search = "", page = 1, archived = false) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useQuery({
    queryKey: queryKeys.projects(organizationId, search, page, archived),
    enabled: Boolean(organizationId),
    queryFn: async () => {
      const { data, error, response } = await apiClient.GET("/api/v1/projects", {
        params: {
          header: { "X-Organization-ID": organizationId },
          query: {
            archived_at__isnull: !archived,
            ordering: "-updated_at",
            page,
            page_size: pageSize,
            search: search || undefined,
          },
        },
      });
      if (error) throwApiError(error, response);
      return data;
    },
  });
}

export function useProjectOptions() {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useInfiniteQuery({
    queryKey: ["projects", organizationId, { options: true }],
    enabled: Boolean(organizationId),
    initialPageParam: 1,
    queryFn: async ({ pageParam, signal }) => {
      const { data, error, response } = await apiClient.GET("/api/v1/projects", {
        signal,
        params: {
          header: { "X-Organization-ID": organizationId },
          query: {
            archived_at__isnull: true,
            ordering: "name,created_at",
            page: pageParam,
            page_size: 100,
          },
        },
      });
      if (error) throwApiError(error, response);
      return data;
    },
    getNextPageParam: (last, pages) => (last.next ? pages.length + 1 : undefined),
    select: (data) => data.pages.flatMap((page) => page.results),
  });
}

export function useProject(projectId: string) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useQuery({
    queryKey: queryKeys.project(organizationId, projectId),
    enabled: Boolean(organizationId && projectId),
    queryFn: async () => {
      const { data, error, response } = await apiClient.GET("/api/v1/projects/{project_id}", {
        params: {
          header: { "X-Organization-ID": organizationId },
          path: { project_id: projectId },
        },
      });
      if (error) throwApiError(error, response);
      return data;
    },
  });
}

export function useCreateProject() {
  const { activeOrganization } = useOrganization();
  const queryClient = useQueryClient();
  const organizationId = activeOrganization?.id ?? "";
  return useMutation({
    mutationFn: async (body: ProjectWrite) => {
      const { data, error, response } = await apiClient.POST("/api/v1/projects", {
        params: { header: { "X-Organization-ID": organizationId } },
        body,
      });
      if (error) throwApiError(error, response);
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects", organizationId] }),
  });
}

export function useUpdateProject(projectId: string) {
  const { activeOrganization } = useOrganization();
  const queryClient = useQueryClient();
  const organizationId = activeOrganization?.id ?? "";
  return useMutation({
    mutationFn: async (body: ProjectUpdate) => {
      const { data, error, response } = await apiClient.PATCH("/api/v1/projects/{project_id}", {
        params: {
          header: { "X-Organization-ID": organizationId },
          path: { project_id: projectId },
        },
        body,
      });
      if (error) throwApiError(error, response);
      return data;
    },
    onSuccess: (project) => {
      queryClient.setQueryData(queryKeys.project(organizationId, projectId), project);
      return queryClient.invalidateQueries({ queryKey: ["projects", organizationId] });
    },
  });
}

export function useProjectVisibility(projectId: string) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (action: "archive" | "restore") => {
      const params = {
        header: { "X-Organization-ID": organizationId },
        path: { project_id: projectId },
      };
      if (action === "restore") {
        const { data, error, response } = await apiClient.POST(
          "/api/v1/projects/{project_id}/restore",
          { params },
        );
        if (error) throwApiError(error, response);
        return data;
      }
      const { error, response } = await apiClient.DELETE("/api/v1/projects/{project_id}", {
        params,
      });
      if (error) throwApiError(error, response);
    },
    onSuccess: async (restored) => {
      if (restored)
        queryClient.setQueryData(queryKeys.project(organizationId, projectId), restored);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["projects", organizationId] }),
        queryClient.invalidateQueries({ queryKey: ["artifacts", organizationId] }),
      ]);
    },
  });
}
