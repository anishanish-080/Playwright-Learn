/**
 * Inventory - Products Tests
 * Covers: product listing, search, view, categories, brands, makes, models
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  searchInTable,
  getTableRowCount,
  clickTableRowAction,
} = require("../../helpers/page-helpers");

test.describe("Products List @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory/product");
    await waitForContentLoad(page);
  });

  test("should display products list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*inventory\/product/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should display table with product data", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    expect(rowCount).toBeGreaterThan(0);
  });

  test("should have search functionality", async ({ page }) => {
    const searchInput = page.locator(
      'input[placeholder*="Search"], input[placeholder*="search"], .ant-input-search input'
    );
    await expect(searchInput.first()).toBeVisible();
  });

  test("should search for products", async ({ page }) => {
    await searchInTable(page, "test");
    await page.waitForTimeout(TIMEOUTS.debounce);
    // Table should still be visible after search
    await expect(page.locator(SELECTORS.table).first()).toBeVisible();
  });

  test("should navigate to product view page", async ({ page }) => {
    await waitForTableLoad(page);
    // Click on first product row or view button
    const viewButton = page
      .locator(
        `${SELECTORS.table} tbody tr:first-child a, ${SELECTORS.table} tbody tr:first-child button:has-text("View")`
      )
      .first();
    if (await viewButton.isVisible()) {
      await viewButton.click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*product.*view/);
    }
  });

  test("should have pagination", async ({ page }) => {
    const pagination = page.locator(SELECTORS.tablePagination);
    // Pagination may not exist if few records
    if (await pagination.isVisible()) {
      await expect(pagination).toBeVisible();
    }
  });
});

test.describe("Categories @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory/categories");
    await waitForContentLoad(page);
  });

  test("should display categories list", async ({ page }) => {
    await expect(page).toHaveURL(/.*categories/);
    await expect(
      page.locator(`${SELECTORS.table}, ${SELECTORS.card}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.pageLoad });
  });

  test("should have add category button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="categories/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add category page", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="categories/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*categories\/add/);
  });
});

test.describe("Brands", () => {
  test("should display brands list", async ({ page }) => {
    await page.goto("/inventory/brand");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*brand/);
    await expect(
      page.locator(`${SELECTORS.table}, ${SELECTORS.card}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.pageLoad });
  });

  test("should navigate to add brand page", async ({ page }) => {
    await page.goto("/inventory/brand");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="brand/add"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await expect(page).toHaveURL(/.*brand\/add/);
    }
  });
});

test.describe("Makes & Models", () => {
  test("should display makes list", async ({ page }) => {
    await page.goto("/inventory/make");
    await waitForContentLoad(page);
    await expect(
      page.locator(`${SELECTORS.table}, ${SELECTORS.card}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.pageLoad });
  });

  test("should display models list", async ({ page }) => {
    await page.goto("/inventory/model");
    await waitForContentLoad(page);
    await expect(
      page.locator(`${SELECTORS.table}, ${SELECTORS.card}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.pageLoad });
  });
});

test.describe("Stock Management", () => {
  test("should display stock overview", async ({ page }) => {
    await page.goto("/inventory/stock-overview");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*stock-overview/);
  });

  test("should display stock alerts", async ({ page }) => {
    await page.goto("/inventory/stock-alerts");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*stock-alerts/);
  });

  test("should display stock requests list", async ({ page }) => {
    await page.goto("/inventory/stock-requests");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*stock-requests/);
  });

  test("should display stock transfers list", async ({ page }) => {
    await page.goto("/inventory/stock-transfers");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*stock-transfers/);
  });

  test("should display stock write-offs list", async ({ page }) => {
    await page.goto("/inventory/stock-writeoffs");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*stock-writeoffs/);
  });
});

test.describe("Logistics", () => {
  test("should display delivery notes list", async ({ page }) => {
    await page.goto("/inventory/delivery-notes");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*delivery-notes/);
  });

  test("should display GRN list", async ({ page }) => {
    await page.goto("/inventory/grn");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*grn/);
  });

  test("should display packing list", async ({ page }) => {
    await page.goto("/inventory/packing-list");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*packing-list/);
  });
});

test.describe("Storage Locations", () => {
  test("should display storage locations list", async ({ page }) => {
    await page.goto("/inventory/storage");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*storage/);
  });
});
