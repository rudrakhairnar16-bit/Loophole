// @ts-nocheck
import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 360, height: 800 } });

test.describe("Loophole full flow", () => {
  test("type rule → confirm → results → improve → practice + AI-off checklist path", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Test your family");

    // Start the rule input
    await page.getByRole("link", { name: /Test our rule/ }).first().click();
    await expect(page.locator("h1")).toContainText("Type the safety rule");

    // Type a rule
    await page.fill('textarea[placeholder*="OTP"]', "Never share your OTP.");
    await page.getByRole("button", { name: /Test our rule/ }).click();

    // Confirm page
    await expect(page.locator("h1")).toContainText("Did we understand you?", { timeout: 15000 });
    await page.getByRole("button", { name: /See results/ }).click();

    // Results page
    await expect(page.locator("h1")).toContainText("Results");
    await expect(page.locator("text=of these 8 patterns")).toBeVisible();
    await expect(page.locator("text=of 4 normal tasks")).toBeVisible();

    // Improve page
    await page.getByRole("link", { name: /Improve my rule/ }).click();
    await expect(page.locator("h1")).toContainText("Improve your rule");
    await page.getByRole("button", { name: /Confirm this rule/ }).click();

    // Practice page
    await page.getByRole("link", { name: /Practice a call/ }).click();
    await expect(page.locator("text=PRACTICE, not a real call")).toBeVisible();
  });

  test("AI-off checklist path", async ({ page }) => {
    await page.goto("/test");
    await page.getByRole("button", { name: /Use checklist instead/ }).click();
    await page.getByText(/I will never share an OTP or code with anyone/).click();
    await page.getByRole("button", { name: /See my results/ }).click();
    await expect(page.locator("h1")).toContainText("Did we understand you?");
    await page.getByRole("button", { name: /See results/ }).click();
    await expect(page.locator("h1")).toContainText("Results");
  });
});
