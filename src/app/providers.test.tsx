import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Providers } from "./providers";

describe("Providers", () => {
  it("renders application content inside the query client boundary", () => {
    render(<Providers><p>Workspace content</p></Providers>);
    expect(screen.getByText("Workspace content")).toBeInTheDocument();
  });
});
