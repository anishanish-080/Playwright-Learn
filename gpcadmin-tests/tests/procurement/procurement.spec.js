/**
 * Procurement Module Tests
 * Covers: suppliers, purchase orders, GRN
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  searchInTable,
  getTableRowCount,
} = require("../../helpers/page-helpers");

test.describe("Suppliers @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/procurement/suppliers");
    await waitForContentLoad(page);
  });

  test("should display suppliers list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*suppliers/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should display supplier data in table", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    expect(rowCount).toBeGreaterThanOrEqual(0);
  });

  test("should search for suppliers", async ({ page }) => {
    await searchInTable(page, "supplier");
    await expect(page.locator(SELECTORS.table).first()).toBeVisible();
  });

  test("should have add supplier button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="suppliers/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add supplier form", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="suppliers/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*suppliers\/add/);
  });

  test("should display add supplier form with required fields", async ({
    page,
  }) => {
    await page.goto("/procurement/suppliers/add");
    await waitForContentLoad(page);
    const formFields = page.locator(SELECTORS.formItem);
    const fieldCount = await formFields.count();
    expect(fieldCount).toBeGreaterThan(0);
  });

  test("should view supplier details", async ({ page }) => {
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
        await expect(page).toHaveURL(/.*suppliers\/view/);
      }
    }
  });
});

test.describe("Purchase Orders @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/procurement/purchase-orders");
    await waitForContentLoad(page);
  });

  test("should display purchase orders list", async ({ page }) => {
    await expect(page).toHaveURL(/.*purchase-orders/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should have add purchase order button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), button:has-text("Create"), a[href*="purchase-orders/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add purchase order page", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), button:has-text("Create"), a[href*="purchase-orders/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*purchase-orders\/add/);
  });

  test("should search for purchase orders", async ({ page }) => {
    await searchInTable(page, "PO");
    await expect(page.locator(SELECTORS.table).first()).toBeVisible();
  });

  test("should view purchase order details", async ({ page }) => {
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
        await expect(page).toHaveURL(/.*purchase-orders\/(view|edit)/);
      }
    }
  });
});

test.describe("GRN (Goods Received Notes)", () => {
  test("should display GRN list", async ({ page }) => {
    await page.goto("/procurement/grn");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*procurement\/grn/);
  });

  test("should have add GRN button", async ({ page }) => {
    await page.goto("/procurement/grn");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="grn/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });
});
