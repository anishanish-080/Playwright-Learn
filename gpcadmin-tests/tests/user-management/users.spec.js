/**
 * User Management Tests
 * Covers: users list, add/edit/view user, roles management
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  searchInTable,
  getTableRowCount,
} = require("../../helpers/page-helpers");

test.describe("Users List @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/usermanagement/user");
    await waitForContentLoad(page);
  });

  test("should display users list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*usermanagement\/user/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should display user data in table", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    expect(rowCount).toBeGreaterThan(0);
  });

  test("should search for users", async ({ page }) => {
    await searchInTable(page, "admin");
    await expect(page.locator(SELECTORS.table).first()).toBeVisible();
  });

  test("should have add user button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="user/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add user form", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="user/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*user\/add/);
  });

  test("should display add user form with fields", async ({ page }) => {
    await page.goto("/usermanagement/user/add");
    await waitForContentLoad(page);
    const formFields = page.locator(SELECTORS.formItem);
    const fieldCount = await formFields.count();
    expect(fieldCount).toBeGreaterThan(0);
  });

  test("should view user details", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    if (rowCount > 0) {
      const viewLink = page
        .locator(
          `${SELECTORS.table} tbody tr:first-child a, ${SELECTORS.table} tbody tr:first-child button:has-text("View")`
        )
        .first();
      if (await viewLink.isVisible()) {
        await viewLink.click();
        await waitForContentLoad(page);
        await expect(page).toHaveURL(/.*user\/(view|edit)/);
      }
    }
  });
});

test.describe("Roles Management @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/usermanagement/roles");
    await waitForContentLoad(page);
  });

  test("should display roles list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*roles/);
    await expect(
      page.locator(`${SELECTORS.table}, ${SELECTORS.card}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.pageLoad });
  });

  test("should have add role button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="roles/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add role page", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="roles/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*roles\/add/);
  });

  test("should display role form with permissions", async ({ page }) => {
    await page.goto("/usermanagement/roles/add");
    await waitForContentLoad(page);
    // Role form should have name field and permission checkboxes
    const formFields = page.locator(SELECTORS.formItem);
    const fieldCount = await formFields.count();
    expect(fieldCount).toBeGreaterThan(0);
  });
});
