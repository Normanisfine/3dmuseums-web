export const queryKeys = {
  organizations: ["organizations"] as const,
  projects: (organizationId: string, search = "", page = 1) => ["projects", organizationId, { search, page }] as const,
  project: (organizationId: string, projectId: string) => ["projects", organizationId, projectId] as const,
  artifacts: (organizationId: string, search = "", page = 1, project = "") => ["artifacts", organizationId, { search, page, project }] as const,
  artifact: (organizationId: string, artifactId: string) => ["artifacts", organizationId, artifactId] as const,
};
