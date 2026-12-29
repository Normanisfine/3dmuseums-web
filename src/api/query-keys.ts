export const queryKeys = {
  organizations: ["organizations"] as const,
  projects: (organizationId: string, search = "", page = 1, archived = false) =>
    ["projects", organizationId, { search, page, archived }] as const,
  project: (organizationId: string, projectId: string) =>
    ["projects", organizationId, projectId] as const,
  artifacts: (organizationId: string, search = "", page = 1, project = "", archived = false) =>
    ["artifacts", organizationId, { search, page, project, archived }] as const,
  artifact: (organizationId: string, artifactId: string) =>
    ["artifacts", organizationId, artifactId] as const,
};
