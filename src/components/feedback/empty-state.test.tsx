import { render, screen } from "@testing-library/react";
import { Archive } from "lucide-react";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("announces its title and supporting guidance", () => {
    render(<EmptyState icon={Archive} title="No artifacts yet" description="Create an artifact to begin." />);

    expect(screen.getByRole("heading", { name: "No artifacts yet" })).toBeInTheDocument();
    expect(screen.getByText("Create an artifact to begin.")).toBeInTheDocument();
  });
});
