import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { RestoreNotice, ArchiveAction } from "./archive-actions";

const props = {
  kind: "artifact",
  archivedAt: "2026-11-01T12:00:00Z",
  pending: false,
  error: null,
  onAction: vi.fn(),
} as const;

describe("collection recovery", () => {
  it("requires confirmation before archiving and lets the curator cancel", async () => {
    const user = userEvent.setup();
    const archive = vi.fn();
    render(<ArchiveAction {...props} onAction={archive} />);
    await user.click(screen.getByText("Archive artifact"));
    await user.click(screen.getByText("Cancel"));
    expect(archive).not.toHaveBeenCalled();
    await user.click(screen.getByText("Archive artifact"));
    await user.click(screen.getByText("Confirm archive"));
    expect(archive).toHaveBeenCalledTimes(1);
  });
  it("directs the user to a locked parent instead of offering restoration", () => {
    render(<RestoreNotice {...props} lockedProject="parent" />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/projects/parent");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
  it("blocks repeat submissions and allows retry after an error", async () => {
    const user = userEvent.setup();
    const restore = vi.fn();
    const { rerender } = render(<RestoreNotice {...props} pending onAction={restore} />);
    expect(screen.getByRole("button")).toBeDisabled();
    rerender(<RestoreNotice {...props} error={new Error("Restore failed")} onAction={restore} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Restore failed");
    await user.click(screen.getByRole("button", { name: "Restore artifact" }));
    expect(restore).toHaveBeenCalledOnce();
  });
});
