export type CollectionFilters = {
  search: string;
  page: number;
  archived?: boolean;
  project?: string;
};

export const pageSize = 12;
type SearchParams = Record<string, string | string[] | undefined>;

export function parseFilters(params: SearchParams) {
  const page = typeof params.page === "string" ? Number(params.page) : 1;
  return {
    search: typeof params.search === "string" ? params.search.trim() : "",
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    archived: params.status === "archived",
  };
}

export function collectionUrl(path: "/projects" | "/artifacts", filters: CollectionFilters) {
  const params = new URLSearchParams();
  if (filters.archived) params.set("status", "archived");
  if (filters.search) params.set("search", filters.search);
  if (path === "/artifacts" && filters.project) params.set("project", filters.project);
  if (filters.page > 1) params.set("page", String(filters.page));
  return params.size ? path + "?" + params : path;
}
