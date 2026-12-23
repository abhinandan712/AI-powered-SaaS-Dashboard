import { test, expect } from "@playwright/test";

test.describe("PulseAI SaaS Dashboard E2E", () => {
  test("renders landing page and navigates to login", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Manage AI tools, projects, and analytics/i,
      })
    ).toBeVisible();

    await page.getByRole("link", { name: "Log in" }).first().click();
    await expect(page).toHaveURL(/\/login/);
    await expect(
      page.getByRole("heading", { name: /Welcome back/i })
    ).toBeVisible();
  });

  test("validates login form and signs in to dashboard", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(
      page.getByText(/Please enter a valid email address/i)
    ).toBeVisible();

    await page.getByLabel("Email address").fill("alex@company.com");
    await page.getByLabel("Password").fill("Password123");
    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(
      page.getByRole("heading", { name: /Welcome back/i })
    ).toBeVisible();
  });

  test("supports creating and searching a project", async ({ page }) => {
    await page.goto("/projects");
    await page.getByRole("button", { name: "New Project" }).click();
    await page.getByLabel("Project Name").fill("Playwright Smoke Project");
    await page
      .getByLabel("Description")
      .fill("Automated E2E verification project record.");
    await page.getByLabel("Owner").fill("QA Engineer");
    await page.getByRole("button", { name: "Create project" }).click();

    await page
      .getByPlaceholder("Search projects...")
      .fill("Playwright Smoke Project");
    await expect(page.getByText("Playwright Smoke Project")).toBeVisible();
  });

  test("loads analytics charts page", async ({ page }) => {
    await page.goto("/analytics");
    await expect(
      page.getByRole("heading", { name: "Analytics" })
    ).toBeVisible();
    await expect(
      page.getByText("AI Request Analytics by Model")
    ).toBeVisible();
  });
});
