import { expect, test } from "@playwright/test";

test("switches between desktop sidebar and mobile navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/dashboard");
  await expect(page.getByTestId("desktop-sidebar")).toBeHidden();
  await expect(page.getByTestId("mobile-navigation")).toBeVisible();
  await expect(page.getByTestId("mobile-navigation").getByRole("link", { name: "Projects" })).toBeVisible();

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.getByTestId("desktop-sidebar")).toBeVisible();
  await expect(page.getByTestId("mobile-navigation")).toBeHidden();
});
