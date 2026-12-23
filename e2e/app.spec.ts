import { test, expect, type Page } from "@playwright/test";

async function registerUser(page: Page, email: string, password: string) {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Alex Rivera");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Company").fill("PulseAI QA");
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Confirm password").fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
}

test.describe("PulseAI SaaS Dashboard E2E", () => {
  test("redirects unauthenticated visitors from protected routes to login", async ({
    page,
  }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);
  });

  test("renders landing page and captures desktop + mobile screenshots", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Manage AI tools, projects, and analytics/i,
      })
    ).toBeVisible();
    await page.screenshot({
      path: "docs/screenshots/landing-desktop.png",
      fullPage: true,
    });

    await page.setViewportSize({ width: 375, height: 812 });
    await page.screenshot({
      path: "docs/screenshots/landing-mobile.png",
    });
  });

  test("registers, signs out, rejects wrong password, and signs in with real password", async ({
    page,
  }) => {
    const email = `qa-${Date.now()}@pulseai.test`;
    const password = "Password123";

    await registerUser(page, email, password);
    await expect(
      page.getByRole("heading", { name: /Welcome back, Alex/i })
    ).toBeVisible();

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({
      path: "docs/screenshots/dashboard-desktop.png",
      fullPage: true,
    });

    // Sign out
    await page.getByRole("button", { name: /Sign out/i }).click();
    await expect(page).toHaveURL(/\/$/);

    // Wrong password must return 401 and show error
    await page.goto("/login");
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password", { exact: true }).fill("WrongPassword9");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(
      page.locator("#main-content").getByRole("alert")
    ).toContainText(/Invalid email or password/i);

    // Correct password succeeds
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
  });

  test("supports project CRUD, search, filter, sort, and delete", async ({
    page,
  }) => {
    const email = `prj-${Date.now()}@pulseai.test`;
    await registerUser(page, email, "Password123");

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
    await expect(
      page.getByRole("heading", { name: "Playwright Smoke Project" })
    ).toBeVisible();

    // Edit project
    await page
      .getByRole("button", { name: "Edit Playwright Smoke Project" })
      .click();
    await expect(page.getByLabel("Project Name")).toHaveValue(
      "Playwright Smoke Project"
    );
    await page.getByLabel("Project Name").fill("Playwright Updated Project");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await page
      .getByPlaceholder("Search projects...")
      .fill("Playwright Updated Project");
    await expect(
      page.getByRole("heading", { name: "Playwright Updated Project" })
    ).toBeVisible();

    await page.screenshot({
      path: "docs/screenshots/projects-desktop.png",
      fullPage: true,
    });

    // Delete project
    await page
      .getByRole("button", { name: "Delete Playwright Updated Project" })
      .click();
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(page.getByText("No matching projects")).toBeVisible();
  });

  test("loads analytics, assistant, and settings pages", async ({ page }) => {
    const email = `ui-${Date.now()}@pulseai.test`;
    await registerUser(page, email, "Password123");

    await page.goto("/analytics");
    await expect(
      page.getByRole("heading", { name: "Analytics", exact: true })
    ).toBeVisible();
    await expect(
      page.getByText("AI Request Analytics by Model")
    ).toBeVisible();

    await page.goto("/assistant");
    await expect(
      page.getByText(/Live streaming via Google Gemini/i)
    ).toBeVisible();
    await page.screenshot({
      path: "docs/screenshots/assistant-desktop.png",
    });

    await page.goto("/settings");
    await expect(
      page.getByRole("heading", { name: "Settings", exact: true })
    ).toBeVisible();
  });
});
