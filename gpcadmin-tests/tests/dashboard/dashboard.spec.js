/**
 * Dashboard Tests
 * Covers: main dashboard, module dashboards, widgets, navigation
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const { waitForContentLoad } = require("../../helpers/page-helpers");

test.describe("Main Dashboard @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard");
    await waitForContentLoad(page);
  });

  test("should load dashboard page", async ({ page }) => {
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator(SELECTORS.content)).toBeVisible();
  });

  test("should display sidebar navigation", async ({ page }) => {
    await expect(page.locator(SELECTORS.sidebar).first()).toBeVisible();
  });

  test("should display header with user info", async ({ page }) => {
    const header = page.locator(SELECTORS.header).first();
    await expect(header).toBeVisible();
  });

  test("should display dashboard widgets/cards", async ({ page }) => {
    // Dashboard typically has stat cards
    const cards = page.locator(`${SELECTORS.card}, .dashboard-card, .stat-card`);
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("should have clickable sidebar menu items", async ({ page }) => {
    const menuItems = page.locator(
      `${SELECTORS.sidebarMenu} ${SELECTORS.sidebarMenuItem}, ${SELECTORS.sidebarMenu} .ant-menu-submenu-title`
    );
    const count = await menuItems.count();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe("Module Dashboards", () => {
  test("should load inventory dashboard", async ({ page }) => {
    await page.goto("/inventory/dashboard");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*inventory.*dashboard/);
  });

  test("should load finance dashboard", async ({ page }) => {
    await page.goto("/finance/dashboard");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*finance.*dashboard/);
  });

  test("should load user management dashboard", async ({ page }) => {
    await page.goto("/usermanagement/dashboard");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*usermanagement.*dashboard/);
  });
});
