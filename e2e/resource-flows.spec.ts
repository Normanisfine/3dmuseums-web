import { expect, test } from "@playwright/test";

test("creates, edits, archives, and restores a project and artifact", async ({ page }) => {
  const suffix = Date.now().toString();
  const projectName = `E2E Collection ${suffix}`;
  const artifactName = `E2E Amphora ${suffix}`;

  await page.goto("/projects");
  const organizationOnboarding = page.getByRole("heading", { name: "Create your organization" });
  await expect(page.getByRole("main")).toContainText(/Projects|Create your organization/);
  if (await organizationOnboarding.isVisible()) {
    await page.getByLabel("Organization name").fill(`E2E Museum ${suffix}`);
    await page.getByRole("button", { name: "Create organization" }).click();
  }
  await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeVisible();

  await page.getByRole("button", { name: "New project" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Create project" }).click();
  await expect(page.getByText("Project name is required.")).toBeVisible();
  await page.getByLabel("Project name").fill(projectName);
  await page.getByLabel("Description").fill("Created by the frontend E2E flow");
  await page.getByRole("dialog").getByRole("button", { name: "Create project" }).click();
  await expect(page).toHaveURL(/\/projects\/[0-9a-f-]+$/);
  await expect(page.getByRole("heading", { name: projectName })).toBeVisible();
  const projectUrl = page.url();

  await page.getByLabel("Description").fill("Updated by the frontend E2E flow");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toHaveText("Project saved.");

  await page.getByRole("link", { name: "View project artifacts" }).click();
  await page.getByRole("button", { name: "New artifact" }).click();
  await expect(page.locator("#artifact-project")).toHaveValue(
    new URL(projectUrl).pathname.split("/").at(-1)!,
  );
  await page.getByLabel("Artifact name").fill(artifactName);
  await page.getByLabel("Object type").fill("Vessel");
  await page.getByLabel("Material").fill("Ceramic");
  await page.getByRole("dialog").getByRole("button", { name: "Create artifact" }).click();
  await expect(page.getByRole("heading", { name: artifactName })).toBeVisible();

  const artifactUrl = page.url();
  await page.getByLabel("Era").fill("Classical");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toHaveText("Artifact saved.");
  await page.getByRole("button", { name: "Archive artifact" }).click();
  await page.getByRole("button", { name: "Confirm archive" }).click();
  await expect(page).toHaveURL(/\/artifacts$/);

  await page.goto(projectUrl);
  await page.getByRole("button", { name: "Archive project" }).click();
  await page.getByRole("button", { name: "Confirm archive" }).click();
  await expect(page).toHaveURL(/\/projects$/);

  await page.goto(artifactUrl);
  await expect(page.getByLabel("Era")).toBeDisabled();
  await expect(page.getByRole("link", { name: "View archived project" })).toHaveAttribute(
    "href",
    new URL(projectUrl).pathname,
  );
  await expect(page.getByRole("button", { name: "Restore artifact" })).toHaveCount(0);

  await page.goto("/dashboard");
  await page.getByRole("link", { name: /Archived projects, [1-9]/ }).click();
  await expect(page.getByRole("link", { name: "Archived", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page.getByRole("searchbox", { name: "Search projects" }).fill(projectName);
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(/status=archived&search=/);
  await page.getByRole("heading", { name: projectName }).click();
  await expect(page.getByLabel("Description")).toBeDisabled();
  await page.getByRole("button", { name: "Restore project" }).click();
  await expect(page.getByLabel("Description")).toBeEnabled();
  await expect(page.getByLabel("Description")).toHaveValue("Updated by the frontend E2E flow");
  await page.getByRole("link", { name: "View project artifacts" }).click();
  await expect(page.getByRole("heading", { name: "No matching artifacts" })).toBeVisible();
  await page.getByRole("link", { name: "Archived", exact: true }).click();
  await expect(page).toHaveURL(/status=archived&project=/);
  await page.getByRole("link", { name: new RegExp(artifactName) }).click();
  await expect(page.getByLabel("Era")).toBeDisabled();
  await page.getByRole("button", { name: "Restore artifact" }).click();
  await expect(page.getByLabel("Era")).toBeEnabled();
  await expect(page.getByLabel("Era")).toHaveValue("Classical");
  await page.goto("/artifacts");
  await expect(page.getByRole("link", { name: new RegExp(artifactName) })).toBeVisible();
});
