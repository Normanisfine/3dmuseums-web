import { expect, test } from "@playwright/test";

test("creates, edits, and archives a project and artifact", async ({ page }) => {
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
  await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();

  await page.getByRole("button", { name: "New project" }).click();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page.getByText("Project name is required.")).toBeVisible();
  await page.getByLabel("Project name").fill(projectName);
  await page.getByLabel("Description").fill("Created by the frontend E2E flow");
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page).toHaveURL(/\/projects\/[0-9a-f-]+$/);
  await expect(page.getByRole("heading", { name: projectName })).toBeVisible();
  const projectUrl = page.url();

  await page.getByLabel("Description").fill("Updated by the frontend E2E flow");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toHaveText("Project saved.");

  await page.goto("/artifacts");
  await page.getByRole("button", { name: "New artifact" }).click();
  await page.locator("#artifact-project").selectOption({ label: projectName });
  await page.getByLabel("Artifact name").fill(artifactName);
  await page.getByLabel("Object type").fill("Vessel");
  await page.getByLabel("Material").fill("Ceramic");
  await page.getByRole("button", { name: "Create artifact" }).click();
  await expect(page.getByRole("heading", { name: artifactName })).toBeVisible();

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
});
