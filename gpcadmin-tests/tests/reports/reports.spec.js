/**
 * Reports Module Tests
 * Covers: sales reports, inventory reports, analysis reports
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const { waitForContentLoad } = require("../../helpers/page-helpers");

test.describe("Sales Reports @smoke", () => {
  test("should display sales report", async ({ page }) => {
    await page.goto("/reports/sales");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports\/sales/);
  });

  test("should display customer sales report", async ({ page }) => {
    await page.goto("/reports/sales/customer");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports\/sales\/customer/);
  });
});

test.describe("Inventory Reports", () => {
  test("should display inventory report", async ({ page }) => {
    await page.goto("/reports/inventory");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports\/inventory/);
  });

  test("should display category report", async ({ page }) => {
    await page.goto("/reports/inventory/category");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*inventory\/category/);
  });

  test("should display brand report", async ({ page }) => {
    await page.goto("/reports/inventory/brand");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*inventory\/brand/);
  });

  test("should display aging report", async ({ page }) => {
    await page.goto("/reports/inventory/aging");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*inventory\/aging/);
  });

  test("should display part number report", async ({ page }) => {
    await page.goto("/reports/inventory/part-number");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*part-number/);
  });

  test("should display make/model report", async ({ page }) => {
    await page.goto("/reports/inventory/make-model");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*make-model/);
  });
});

test.describe("Analysis Reports", () => {
  test("should display search report", async ({ page }) => {
    await page.goto("/reports/search");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports\/search/);
  });

  test("should display hot selling report", async ({ page }) => {
    await page.goto("/reports/hot-selling");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*hot-selling/);
  });

  test("should display grouped products report", async ({ page }) => {
    await page.goto("/reports/grouped-products");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*grouped-products/);
  });

  test("should display finance report", async ({ page }) => {
    await page.goto("/reports/finance");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports\/finance/);
  });
});

test.describe("Inventory Reports Hub", () => {
  test("should display reports hub", async ({ page }) => {
    await page.goto("/inventory/reports-hub");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports-hub/);
  });

  test("should display stock report", async ({ page }) => {
    await page.goto("/inventory/reports-hub/stock");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports-hub\/stock/);
  });

  test("should display movement report", async ({ page }) => {
    await page.goto("/inventory/reports-hub/movement");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reports-hub\/movement/);
  });
});
