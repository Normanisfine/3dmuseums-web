import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Project } from "./api";
import { ProjectList } from "./project-list";

const mocks = vi.hoisted(() => ({ useProjects: vi.fn(), push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("./api", () => ({ useProjects: mocks.useProjects, useCreateProject: () => ({ mutate: vi.fn(), reset: vi.fn(), isPending: false, isError: false }) }));

const project = { id: "00000000-0000-0000-0000-000000000001", organization: "00000000-0000-0000-0000-000000000002", creator: "00000000-0000-0000-0000-000000000003", name: "Ancient Ceramics", description: "Collection of vessels", banner_key: "", archived_at: null, tags: [], created_at: "2026-08-24T12:00:00Z", updated_at: "2026-08-24T12:00:00Z" } satisfies Project;

describe("ProjectList", () => {
  beforeEach(() => mocks.useProjects.mockReset());
  it("renders API-backed projects", () => { mocks.useProjects.mockReturnValue({ isPending: false, isError: false, data: { count: 1, next: null, previous: null, results: [project] } }); render(<ProjectList search="" page={1} />); expect(screen.getByRole("heading", { name: "Ancient Ceramics" })).toBeInTheDocument(); });
  it("renders a useful empty state", () => { mocks.useProjects.mockReturnValue({ isPending: false, isError: false, data: { count: 0, next: null, previous: null, results: [] } }); render(<ProjectList search="" page={1} />); expect(screen.getByRole("heading", { name: "No projects yet" })).toBeInTheDocument(); });
  it("renders an API error with retry", () => { const refetch = vi.fn(); mocks.useProjects.mockReturnValue({ isPending: false, isError: true, error: new Error("Service unavailable"), refetch }); render(<ProjectList search="" page={1} />); expect(screen.getByRole("alert")).toHaveTextContent("Service unavailable"); });
});
