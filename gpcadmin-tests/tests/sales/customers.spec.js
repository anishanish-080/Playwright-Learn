/**
 * Sales - Customer Management Tests
 * Covers: customer listing, search, add, view, edit, customer groups
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  searchInTable,
  getTableRowCount,
} = require("../../helpers/page-helpers");

test.describe("Customers List @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sales/customer");
    await waitForContentLoad(page);
  });

  test("should display customers list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*sales\/customer/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should display customer data in table", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    expect(rowCount).toBeGreaterThan(0);
  });

  test("should search for customers", async ({ page }) => {
    await searchInTable(page, "gulf");
    await expect(page.locator(SELECTORS.table).first()).toBeVisible();
  });

  test("should have add customer button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="customer/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add customer page", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="customer/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*customer\/add/);
  });

  test("should navigate to customer view page", async ({ page }) => {
    await waitForTableLoad(page);
    const viewLink = page
      .locator(
        `${SELECTORS.table} tbody tr:first-child a, ${SELECTORS.table} tbody tr:first-child button:has-text("View")`
      )
      .first();
    if (await viewLink.isVisible()) {
      await viewLink.click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*customer\/(view|edit)/);
    }
  });
});

test.describe("Add Customer Form", () => {
  test("should display add customer form with required fields", async ({
    page,
  }) => {
    await page.goto("/sales/customer/add");
    await waitForContentLoad(page);

    // Check for common customer form fields
    const formFields = page.locator(SELECTORS.formItem);
    const fieldCount = await formFields.count();
    expect(fieldCount).toBeGreaterThan(0);
  });

  test("should show validation errors on empty submission", async ({
    page,
  }) => {
    await page.goto("/sales/customer/add");
    await waitForContentLoad(page);

    // Try to submit empty form
    const submitButton = page.locator(
      'button:has-text("Save"), button:has-text("Submit"), button:has-text("Create"), button[type="submit"]'
    );
    if (await submitButton.first().isVisible()) {
      await submitButton.first().click();

      // Should show validation errors
      const errors = page.locator(
        ".ant-form-item-explain-error, .error-message"
      );
      await expect(errors.first()).toBeVisible({ timeout: 5000 });
    }
  });
});

test.describe("Customer Groups", () => {
  test("should display customer groups list", async ({ page }) => {
    await page.goto("/sales/customer-groups");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*customer-groups/);
  });

  test("should have add customer group button", async ({ page }) => {
    await page.goto("/sales/customer-groups");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="customer-groups/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });
});
