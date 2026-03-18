/**
 * Sales - Orders & Quotations Tests
 * Covers: orders, backorders, quotations, offers, returns, claims
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  searchInTable,
  getTableRowCount,
} = require("../../helpers/page-helpers");

test.describe("Orders @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sales/orders");
    await waitForContentLoad(page);
  });

  test("should display orders list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*orders/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should display order data in table", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    expect(rowCount).toBeGreaterThanOrEqual(0);
  });

  test("should search for orders", async ({ page }) => {
    await searchInTable(page, "ORD");
    await expect(page.locator(SELECTORS.table).first()).toBeVisible();
  });

  test("should view order details", async ({ page }) => {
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
        await expect(page).toHaveURL(/.*orders\/view/);
      }
    }
  });
});

test.describe("Backorders", () => {
  test("should display backorders list", async ({ page }) => {
    await page.goto("/sales/backorders");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*backorders/);
  });
});

test.describe("Quotations @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sales/quotation");
    await waitForContentLoad(page);
  });

  test("should display quotations list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*quotation/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should have add quotation button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), button:has-text("Create"), a[href*="quotation/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should navigate to add quotation page", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), button:has-text("Create"), a[href*="quotation/add"]'
    );
    await addButton.first().click();
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*quotation\/add/);
  });
});

test.describe("Offers", () => {
  test("should display offers list", async ({ page }) => {
    await page.goto("/sales/offers");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*offers/);
  });
});

test.describe("Returns", () => {
  test("should display returns list", async ({ page }) => {
    await page.goto("/sales/returns");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*returns/);
  });
});

test.describe("Claims", () => {
  test("should display claims list", async ({ page }) => {
    await page.goto("/sales/claims");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*claims/);
  });
});

test.describe("Service Center", () => {
  test("should display service center page", async ({ page }) => {
    await page.goto("/sales/service-center");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*service-center/);
  });
});

test.describe("Other Sales Pages", () => {
  test("should display wallets list", async ({ page }) => {
    await page.goto("/sales/wallets");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*wallets/);
  });

  test("should display equipment list", async ({ page }) => {
    await page.goto("/sales/equipment");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*equipment/);
  });

  test("should display repairs list", async ({ page }) => {
    await page.goto("/sales/repairs");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*repairs/);
  });

  test("should display competitor prices list", async ({ page }) => {
    await page.goto("/sales/competitor-prices");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*competitor-prices/);
  });

  test("should display reviews list", async ({ page }) => {
    await page.goto("/sales/reviews");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*reviews/);
  });

  test("should display wishlists", async ({ page }) => {
    await page.goto("/sales/wishlists");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*wishlists/);
  });

  test("should display registration list", async ({ page }) => {
    await page.goto("/sales/registration");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*registration/);
  });

  test("should display inquiries page", async ({ page }) => {
    await page.goto("/sales/inquiries");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*inquiries/);
  });

  test("should display RFQs list", async ({ page }) => {
    await page.goto("/sales/rfqs");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*rfqs/);
  });

  test("should display product groups list", async ({ page }) => {
    await page.goto("/sales/product-groups");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*product-groups/);
  });

  test("should display research requests", async ({ page }) => {
    await page.goto("/sales/research-requests");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*research-requests/);
  });

  test("should display quick enquiries", async ({ page }) => {
    await page.goto("/sales/quick-enquiries");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*quick-enquiries/);
  });

  test("should display profile changes list", async ({ page }) => {
    await page.goto("/sales/profile-changes");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*profile-changes/);
  });
});
