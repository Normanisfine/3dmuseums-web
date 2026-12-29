import { expect, it } from "vitest";
import { queryKeys } from "@/api/query-keys";
import { collectionUrl, parseFilters } from "./collection";

it("keeps search, project and archive filters together across pages", () => {
  const filters = { project: "parent", page: 3, search: "Clay & stone", archived: true };
  expect(collectionUrl("/artifacts", filters)).toBe(
    "/artifacts?status=archived&search=Clay+%26+stone&project=parent&page=3",
  );
  expect(collectionUrl("/projects", { ...filters, archived: false, page: 1 })).toBe(
    "/projects?search=Clay+%26+stone",
  );
});

it("normalizes invalid pages and repeated parameters", () => {
  expect(parseFilters({ page: "2.5", status: ["archived", "active"], search: ["a", "b"] })).toEqual(
    { page: 1, archived: false, search: "" },
  );
});

it("keeps archived results separate across views and tenants", () => {
  expect(queryKeys.projects("museum")).not.toEqual(queryKeys.projects("museum", "", 1, true));
  expect(queryKeys.artifacts("museum")).not.toEqual(queryKeys.artifacts("museum", "", 1, "", true));
  expect(queryKeys.artifacts("museum", "", 1, "", true)).not.toEqual(
    queryKeys.artifacts("other", "", 1, "", true),
  );
});
