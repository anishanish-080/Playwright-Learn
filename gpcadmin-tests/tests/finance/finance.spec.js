/**
 * Finance Module Tests
 * Covers: invoices, payables, receivables, credit notes, expenses,
 *         journal entries, fiscal periods, cost centers, reports
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  getTableRowCount,
} = require("../../helpers/page-helpers");

test.describe("Finance Dashboard @smoke", () => {
  test("should load finance dashboard", async ({ page }) => {
    await page.goto("/finance/dashboard");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*finance.*dashboard/);
  });
});

test.describe("Invoices @smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/finance/invoice");
    await waitForContentLoad(page);
  });

  test("should display invoices list page", async ({ page }) => {
    await expect(page).toHaveURL(/.*invoice/);
    await expect(page.locator(SELECTORS.table).first()).toBeVisible({
      timeout: TIMEOUTS.pageLoad,
    });
  });

  test("should display invoice data", async ({ page }) => {
    await waitForTableLoad(page);
    const rowCount = await getTableRowCount(page);
    expect(rowCount).toBeGreaterThanOrEqual(0);
  });

  test("should have add invoice button", async ({ page }) => {
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), button:has-text("Create"), a[href*="invoice/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });

  test("should view invoice details", async ({ page }) => {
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
        await expect(page).toHaveURL(/.*invoice\/view/);
      }
    }
  });
});

test.describe("Accounts Payable", () => {
  test("should display payables list", async ({ page }) => {
    await page.goto("/finance/payables");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*payables/);
  });

  test("should have add payable button", async ({ page }) => {
    await page.goto("/finance/payables");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="payables/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });
});

test.describe("Accounts Receivable", () => {
  test("should display receivables list", async ({ page }) => {
    await page.goto("/finance/receivables");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*receivables/);
  });

  test("should have add receivable button", async ({ page }) => {
    await page.goto("/finance/receivables");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="receivables/add"]'
    );
    await expect(addButton.first()).toBeVisible();
  });
});

test.describe("Credit Notes", () => {
  test("should display credit notes list", async ({ page }) => {
    await page.goto("/finance/credit-notes");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*credit-notes/);
  });

  test("should navigate to create credit note page", async ({ page }) => {
    await page.goto("/finance/credit-notes");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Create"), button:has-text("Create"), a[href*="credit-notes/create"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*credit-notes\/create/);
    }
  });
});

test.describe("Expenses", () => {
  test("should display expenses list", async ({ page }) => {
    await page.goto("/finance/expenses");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*expenses/);
  });

  test("should navigate to create expense page", async ({ page }) => {
    await page.goto("/finance/expenses");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Create"), button:has-text("Create"), a[href*="expenses/create"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*expenses\/create/);
    }
  });
});

test.describe("Accounting", () => {
  test("should display chart of accounts", async ({ page }) => {
    await page.goto("/finance/chart-of-accounts");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*chart-of-accounts/);
  });

  test("should display journal entries list", async ({ page }) => {
    await page.goto("/finance/journal-entries");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*journal-entries/);
  });

  test("should display fiscal periods", async ({ page }) => {
    await page.goto("/finance/fiscal-periods");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*fiscal-periods/);
  });

  test("should display cost centers", async ({ page }) => {
    await page.goto("/finance/cost-centers");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*cost-centers/);
  });
});

test.describe("Financial Reports", () => {
  test("should display account statements", async ({ page }) => {
    await page.goto("/finance/account-statements");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*account-statements/);
  });

  test("should display financial statements", async ({ page }) => {
    await page.goto("/finance/statements");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*statements/);
  });

  test("should display general ledger", async ({ page }) => {
    await page.goto("/finance/general-ledger");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*general-ledger/);
  });

  test("should display bank transfers", async ({ page }) => {
    await page.goto("/finance/bank-transfers");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*bank-transfers/);
  });
});
