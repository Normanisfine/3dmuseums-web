import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProjectForm } from "./project-form";

vi.mock("./api", () => ({ useCreateProject: () => ({ mutate: vi.fn(), reset: vi.fn(), isPending: false, isError: false }) }));

describe("ProjectForm", () => {
  it("shows client-side validation before submitting", async () => {
    const user = userEvent.setup();
    render(<ProjectForm open onClose={vi.fn()} onCreated={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "Create project" }));
    expect(await screen.findByText("Project name is required.")).toBeInTheDocument();
  });
});
