/**
 * Content Module Tests
 * Covers: banners, blogs, FAQs, pages, menus, media, widgets, testimonials
 */

const { test, expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("../../helpers/constants");
const {
  waitForContentLoad,
  waitForTableLoad,
  getTableRowCount,
} = require("../../helpers/page-helpers");

test.describe("Banners @smoke", () => {
  test("should display banners list", async ({ page }) => {
    await page.goto("/content/banner");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*content\/banner/);
  });

  test("should navigate to add banner page", async ({ page }) => {
    await page.goto("/content/banner");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="banner/add"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*banner\/add/);
    }
  });

  test("should display banner categories", async ({ page }) => {
    await page.goto("/content/banner/category");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*banner\/category/);
  });
});

test.describe("Blogs @smoke", () => {
  test("should display blogs list", async ({ page }) => {
    await page.goto("/content/blog");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*content\/blog/);
  });

  test("should navigate to add blog page", async ({ page }) => {
    await page.goto("/content/blog");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="blog/add"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*blog\/add/);
    }
  });

  test("should display blog categories", async ({ page }) => {
    await page.goto("/content/blog/category");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*blog\/category/);
  });

  test("should display blog tags", async ({ page }) => {
    await page.goto("/content/blog/tag");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*blog\/tag/);
  });

  test("should display blog authors", async ({ page }) => {
    await page.goto("/content/blog/author");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*blog\/author/);
  });
});

test.describe("FAQs", () => {
  test("should display FAQ categories", async ({ page }) => {
    await page.goto("/content/faq/category");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*faq\/category/);
  });

  test("should display FAQs list", async ({ page }) => {
    await page.goto("/content/faq");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*content\/faq/);
  });
});

test.describe("Pages", () => {
  test("should display pages list", async ({ page }) => {
    await page.goto("/content/page");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*content\/page/);
  });

  test("should navigate to add page", async ({ page }) => {
    await page.goto("/content/page");
    await waitForContentLoad(page);
    const addButton = page.locator(
      'a:has-text("Add"), button:has-text("Add"), a[href*="page/add"]'
    );
    if (await addButton.first().isVisible()) {
      await addButton.first().click();
      await waitForContentLoad(page);
      await expect(page).toHaveURL(/.*page\/add/);
    }
  });

  test("should display page categories", async ({ page }) => {
    await page.goto("/content/page/category");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*page\/category/);
  });
});

test.describe("Other Content Pages", () => {
  test("should display modules list", async ({ page }) => {
    await page.goto("/content/modules");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*modules/);
  });

  test("should display media library", async ({ page }) => {
    await page.goto("/content/media");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*media/);
  });

  test("should display menus page", async ({ page }) => {
    await page.goto("/content/menus");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*menus/);
  });

  test("should display widgets list", async ({ page }) => {
    await page.goto("/content/widgets");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*widgets/);
  });

  test("should display labels list", async ({ page }) => {
    await page.goto("/content/labels");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*labels/);
  });

  test("should display testimonials list", async ({ page }) => {
    await page.goto("/content/testimonial");
    await waitForContentLoad(page);
    await expect(page).toHaveURL(/.*testimonial/);
  });
});
