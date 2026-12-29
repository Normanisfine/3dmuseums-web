"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { throwApiError } from "@/api/errors";
import type { components } from "@/api/generated/schema";
import { pageSize } from "@/lib/collection";
import { queryKeys } from "@/api/query-keys";
import { useOrganization } from "@/features/organizations/organization-context";

export type Artifact = components["schemas"]["Artifact"];
export type ArtifactCreate = components["schemas"]["ArtifactCreateRequest"];
export type ArtifactUpdate = components["schemas"]["PatchedArtifactUpdateRequest"];

export function useArtifacts(search = "", page = 1, project = "", archived = false) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useQuery({
    queryKey: queryKeys.artifacts(organizationId, search, page, project, archived),
    enabled: Boolean(organizationId),
    queryFn: async () => {
      const { data, error, response } = await apiClient.GET("/api/v1/artifacts", {
        params: {
          header: { "X-Organization-ID": organizationId },
          query: {
            archived_at__isnull: !archived,
            project__archived_at__isnull: true,
            ordering: "-updated_at",
            page,
            page_size: pageSize,
            search: search || undefined,
            project: project || undefined,
          },
        },
      });
      if (error) throwApiError(error, response);
      return data;
    },
  });
}
export function useArtifact(artifactId: string) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  return useQuery({
    queryKey: queryKeys.artifact(organizationId, artifactId),
    enabled: Boolean(organizationId),
    queryFn: async () => {
      const { data, error, response } = await apiClient.GET("/api/v1/artifacts/{artifact_id}", {
        params: {
          header: { "X-Organization-ID": organizationId },
          path: { artifact_id: artifactId },
        },
      });
      if (error) throwApiError(error, response);
      return data;
    },
  });
}
export function useCreateArtifact() {
  const { activeOrganization } = useOrganization();
  const queryClient = useQueryClient();
  const organizationId = activeOrganization?.id ?? "";
  return useMutation({
    mutationFn: async (body: ArtifactCreate) => {
      const { data, error, response } = await apiClient.POST("/api/v1/artifacts", {
        params: { header: { "X-Organization-ID": organizationId } },
        body,
      });
      if (error) throwApiError(error, response);
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["artifacts", organizationId] }),
  });
}
export function useUpdateArtifact(artifactId: string) {
  const { activeOrganization } = useOrganization();
  const queryClient = useQueryClient();
  const organizationId = activeOrganization?.id ?? "";
  return useMutation({
    mutationFn: async (body: ArtifactUpdate) => {
      const { data, error, response } = await apiClient.PATCH("/api/v1/artifacts/{artifact_id}", {
        params: {
          header: { "X-Organization-ID": organizationId },
          path: { artifact_id: artifactId },
        },
        body,
      });
      if (error) throwApiError(error, response);
      return data;
    },
    onSuccess: (artifact) => {
      queryClient.setQueryData(queryKeys.artifact(organizationId, artifactId), artifact);
      return queryClient.invalidateQueries({ queryKey: ["artifacts", organizationId] });
    },
  });
}
export function useArtifactVisibility(artifactId: string) {
  const { activeOrganization } = useOrganization();
  const organizationId = activeOrganization?.id ?? "";
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (action: "archive" | "restore") => {
      const params = {
        header: { "X-Organization-ID": organizationId },
        path: { artifact_id: artifactId },
      };
      if (action === "restore") {
        const { data, error, response } = await apiClient.POST(
          "/api/v1/artifacts/{artifact_id}/restore",
          { params },
        );
        if (error) throwApiError(error, response);
        return data;
      }
      const { error, response } = await apiClient.DELETE("/api/v1/artifacts/{artifact_id}", {
        params,
      });
      if (error) throwApiError(error, response);
    },
    onSuccess: async (restored) => {
      if (restored)
        queryClient.setQueryData(queryKeys.artifact(organizationId, artifactId), restored);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["artifacts", organizationId] }),
      ]);
    },
  });
}
