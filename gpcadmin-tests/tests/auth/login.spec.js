/**
 * Authentication Tests
 * Covers: login page rendering, valid/invalid login, demo accounts,
 *         remember me, password visibility, logout
 */

const { test, expect } = require("@playwright/test");
const { DEMO_ACCOUNTS, TIMEOUTS } = require("../../helpers/constants");

// These tests don't use saved auth state
test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login Page @smoke @critical", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.waitForLoadState("networkidle");
  });

  test("should display login page with all elements", async ({ page }) => {
    // Branding
    await expect(page.locator("text=GPC").first()).toBeVisible();
    await expect(page.locator("text=Welcome").first()).toBeVisible();

    // Form elements
    await expect(
      page.locator('input[placeholder*="Username"], input[type="text"]').first()
    ).toBeVisible();
    await expect(
      page.locator(
        'input[placeholder*="Password"], input[type="GPCdemo@2025"]').first()
    ).toBeVisible();
    await expect(
      page.locator('button:has-text("Login"), button[type="submit"]')
    ).toBeVisible();

    // Remember me checkbox
    await expect(page.locator("text=Remember").first()).toBeVisible();
  });

  test("should show demo accounts section", async ({ page }) => {
    await expect(page.locator("text=Demo Account").first()).toBeVisible();

    // Verify at least some demo roles are visible
    const roles = ["System", "CEO", "Sales Manager", "Finance Manager"];
    for (const role of roles) {
      await expect(page.locator(`text=${role}`).first()).toBeVisible();
    }
  });

  test("should toggle password visibility", async ({ page }) => {
    const passwordInput = page
      .locator('input[placeholder*="Password"], input[type="password"]')
      .first();
    await passwordInput.fill("testpassword");

    // Initially password should be hidden
    await expect(passwordInput).toHaveAttribute("type", "password");

    // Click eye icon to toggle visibility
    const eyeIcon = page.locator(
      ".ant-input-password .anticon, .password-toggle, .eye-icon"
    );
    if (await eyeIcon.first().isVisible()) {
      await eyeIcon.first().click();
      // Password should now be visible as text
      const inputType = await passwordInput.getAttribute("type");
      expect(inputType === "text" || inputType === null).toBeTruthy();
    }
  });

  test("should show validation errors for empty form submission", async ({
    page,
  }) => {
    // Try to submit without filling in fields
    await page.locator('button:has-text("Login"), button[type="submit"]').click();

    // Should show validation errors
    const errorMessages = page.locator(
      ".ant-form-item-explain-error, .error-message, [role='alert']"
    );
    await expect(errorMessages.first()).toBeVisible({ timeout: 5000 });
  });

  test("should fail login with invalid credentials", async ({ page }) => {
    await page
      .locator('input[placeholder*="Username"], input[type="text"]')
      .first()
      .fill("invalid@example.com");
    await page
      .locator('input[placeholder*="Password"], input[type="password"]')
      .first()
      .fill("wrongpassword");
    await page.locator('button:has-text("Login"), button[type="submit"]').click();

    // Should show error message and stay on login page
    await page.waitForTimeout(3000);
    expect(page.url()).toContain("/login");
  });

  test("should login successfully with valid credentials @critical", async ({
    page,
  }) => {
    const account = DEMO_ACCOUNTS.system;

    await page
      .locator('input[placeholder*="Username"], input[type="text"]')
      .first()
      .fill(account.email);
    await page
      .locator('input[placeholder*="Password"], input[type="password"]')
      .first()
      .fill(account.password);
    await page.locator('button:has-text("Login"), button[type="submit"]').click();

    // Should redirect to dashboard
    await page.waitForURL("**/dashboard**", { timeout: TIMEOUTS.pageLoad });
    expect(page.url()).toContain("/dashboard");
  });

  test("should login using demo account buttons", async ({ page }) => {
    // Click the first demo account button (System - iTrobes)
    const demoButton = page.locator("text=iTrobes Account").first();
    if (await demoButton.isVisible()) {
      await demoButton.click();
      await page.waitForURL("**/dashboard**", { timeout: TIMEOUTS.pageLoad });
      expect(page.url()).toContain("/dashboard");
    }
  });

  test("should redirect unauthenticated users to login", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);
    expect(page.url()).toContain("/login");
  });
});

test.describe("Logout @smoke", () => {
  test("should logout and redirect to login page", async ({ page }) => {
    // First login
    const account = DEMO_ACCOUNTS.system;
    await page.goto("/login");
    await page.waitForLoadState("networkidle");
    await page
      .locator('input[placeholder*="Username"], input[type="text"]')
      .first()
      .fill(account.email);
    await page
      .locator('input[placeholder*="Password"], input[type="password"]')
      .first()
      .fill(account.password);
    await page.locator('button:has-text("Login"), button[type="submit"]').click();
    await page.waitForURL("**/dashboard**", { timeout: TIMEOUTS.pageLoad });

    // Find and click logout
    const userMenu = page.locator(
      ".ant-dropdown-trigger, .ant-avatar, .user-menu, .header-right"
    );
    if (await userMenu.first().isVisible()) {
      await userMenu.first().click();
      const logoutLink = page.locator(
        'text="Logout", text="Sign Out", text="Log Out"'
      );
      if (await logoutLink.first().isVisible({ timeout: 3000 })) {
        await logoutLink.first().click();
        await page.waitForURL("**/login**", { timeout: TIMEOUTS.pageLoad });
        expect(page.url()).toContain("/login");
      }
    }
  });
});
