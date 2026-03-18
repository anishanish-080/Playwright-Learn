/**
 * Settings Module Tests
 * Covers: general settings, store, communication, product settings,
 *         notifications, SEO, currencies, workflow designer
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const { waitForContentLoad } = require("../../helpers/page-helpers");

test.describe("General Settings @smoke", () => {
  test("should display settings page", async ({ page }) => {
    await page.goto("/settings");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*settings/);
  });

  test("should display general settings", async ({ page }) => {
    await page.goto("/settings/general");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*settings\/general/);
  });

  test("should display settings management", async ({ page }) => {
    await page.goto("/settings/management");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*settings\/management/);
  });
});

test.describe("Store Settings", () => {
  test("should display stores list", async ({ page }) => {
    await page.goto("/settings/store");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*settings\/store/);
  });

  test("should navigate to add store page", async ({ page }) => {
    await page.goto("/settings/store");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="store/add"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*store\/add/);
    }
  });
});

test.describe("Communication Settings", () => {
  test("should display communication settings", async ({ page }) => {
    await page.goto("/settings/communication-settings");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*communication-settings/);
  });

  test("should display mail settings", async ({ page }) => {
    await page.goto("/settings/communication/mail");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*communication\/mail/);
  });

  test("should display mail layouts", async ({ page }) => {
    await page.goto("/settings/communication/maillayouts");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*maillayouts/);
  });

  test("should display mail templates", async ({ page }) => {
    await page.goto("/settings/communication/mailtemplates");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*mailtemplates/);
  });
});

test.describe("Product Settings", () => {
  test("should display product general settings", async ({ page }) => {
    await page.goto("/settings/product/general");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*product\/general/);
  });

  test("should display product tags", async ({ page }) => {
    await page.goto("/settings/product/tags");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*product\/tags/);
  });

  test("should display product units", async ({ page }) => {
    await page.goto("/settings/product/units");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*product\/units/);
  });

  test("should display product attributes", async ({ page }) => {
    await page.goto("/settings/product/attributes");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*product\/attributes/);
  });
});

test.describe("Sales Settings", () => {
  test("should display payment methods", async ({ page }) => {
    await page.goto("/settings/sales/payment-method");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*payment-method/);
  });
});

test.describe("Procurement Settings", () => {
  test("should display credit periods", async ({ page }) => {
    await page.goto("/settings/procurement/credit-period");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*credit-period/);
  });

  test("should display delivery partners", async ({ page }) => {
    await page.goto("/settings/procurement/delivery-partner");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*delivery-partner/);
  });

  test("should display shipping modes", async ({ page }) => {
    await page.goto("/settings/procurement/ship-mode");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*ship-mode/);
  });
});

test.describe("Notifications", () => {
  test("should display notification center", async ({ page }) => {
    await page.goto("/notifications/center");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*notifications\/center/);
  });

  test("should display document expiry alerts", async ({ page }) => {
    await page.goto("/notifications/document-expiry");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*document-expiry/);
  });

  test("should display stock alerts", async ({ page }) => {
    await page.goto("/notifications/stock-alerts");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*stock-alerts/);
  });

  test("should display notification templates", async ({ page }) => {
    await page.goto("/notifications/templates");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*notifications\/templates/);
  });

  test("should display notification logs", async ({ page }) => {
    await page.goto("/notifications/logs");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*notifications\/logs/);
  });
});

test.describe("System Settings", () => {
  test("should display SEO settings", async ({ page }) => {
    await page.goto("/settings/seo");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*seo/);
  });

  test("should display activity logs", async ({ page }) => {
    await page.goto("/settings/activity-logs");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*activity-logs/);
  });

  test("should display currencies", async ({ page }) => {
    await page.goto("/settings/currencies");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*currencies/);
  });

  test("should display company branding", async ({ page }) => {
    await page.goto("/settings/company-branding");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*company-branding/);
  });

  test("should display payment gateways", async ({ page }) => {
    await page.goto("/settings/payment-gateways");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*payment-gateways/);
  });

  test("should display workflow designer", async ({ page }) => {
    await page.goto("/settings/workflow-designer");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*workflow-designer/);
  });

  test("should display broken links", async ({ page }) => {
    await page.goto("/settings/broken-links");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*broken-links/);
  });
});

test.describe("Financial Settings", () => {
  test("should display countries", async ({ page }) => {
    await page.goto("/settings/financial/country");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*financial\/country/);
  });

  test("should display states", async ({ page }) => {
    await page.goto("/settings/financial/state");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*financial\/state/);
  });

  test("should display cities", async ({ page }) => {
    await page.goto("/settings/financial/city");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*financial\/city/);
  });
});
