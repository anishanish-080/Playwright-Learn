/**
 * Common page interaction helpers
 */

const { expect } = require("@playwright/test");
const { SELECTORS, TIMEOUTS } = require("./constants");

/**
 * Navigate to a page via the sidebar menu
 * @param {import('@playwright/test').Page} page
 * @param {string[]} menuPath - Array of menu items to click (e.g., ['Inventory', 'Products'])
 */
async function navigateViaSidebar(page, menuPath) {
  for (const menuItem of menuPath) {
    const menuLink = page.locator(
      `${SELECTORS.sidebarMenu} :text("${menuItem}")`
    );
    await menuLink.first().click();
    await page.waitForTimeout(TIMEOUTS.animation);
  }
}

/**
 * Wait for page content to fully load (no spinners/skeletons)
 * @param {import('@playwright/test').Page} page
 */
async function waitForContentLoad(page) {
  // Wait for any spinners to disappear
  await page
    .locator(SELECTORS.spin)
    .first()
    .waitFor({ state: "hidden", timeout: TIMEOUTS.pageLoad })
    .catch(() => {});
  // Wait for skeletons to disappear
  await page
    .locator(SELECTORS.skeleton)
    .first()
    .waitFor({ state: "hidden", timeout: TIMEOUTS.pageLoad })
    .catch(() => {});
}

/**
 * Wait for a table to load with data
 * @param {import('@playwright/test').Page} page
 */
async function waitForTableLoad(page) {
  await waitForContentLoad(page);
  await page
    .locator(SELECTORS.table)
    .first()
    .waitFor({ state: "visible", timeout: TIMEOUTS.pageLoad });
}

/**
 * Get the count of table rows (excluding header)
 * @param {import('@playwright/test').Page} page
 * @returns {Promise<number>}
 */
async function getTableRowCount(page) {
  await waitForTableLoad(page);
  return page.locator(`${SELECTORS.table} tbody tr`).count();
}

/**
 * Search in a table using the search input
 * @param {import('@playwright/test').Page} page
 * @param {string} searchText
 */
async function searchInTable(page, searchText) {
  const searchInput = page.locator(
    'input[placeholder*="Search"], input[placeholder*="search"], .ant-input-search input'
  );
  await searchInput.first().fill(searchText);
  await page.waitForTimeout(TIMEOUTS.debounce);
  await waitForContentLoad(page);
}

/**
 * Click a table action button for a specific row
 * @param {import('@playwright/test').Page} page
 * @param {number} rowIndex - 0-based row index
 * @param {string} actionText - Text of the action button (e.g., 'Edit', 'View', 'Delete')
 */
async function clickTableRowAction(page, rowIndex, actionText) {
  const row = page.locator(`${SELECTORS.table} tbody tr`).nth(rowIndex);
  const actionButton = row.locator(`text="${actionText}"`);

  if (await actionButton.isVisible()) {
    await actionButton.click();
  } else {
    // Try dropdown actions menu
    const moreButton = row.locator(
      ".ant-dropdown-trigger, .anticon-more, .anticon-ellipsis"
    );
    if (await moreButton.isVisible()) {
      await moreButton.click();
      await page.locator(`.ant-dropdown text="${actionText}"`).click();
    }
  }
}

/**
 * Fill an Ant Design Select component
 * @param {import('@playwright/test').Page} page
 * @param {string} label - The label or placeholder of the select
 * @param {string} optionText - The text of the option to select
 */
async function fillSelect(page, label, optionText) {
  const selectTrigger = page.locator(
    `.ant-form-item:has-text("${label}") ${SELECTORS.select} .ant-select-selector`
  );
  await selectTrigger.first().click();
  await page
    .locator(
      `${SELECTORS.selectDropdown} .ant-select-item-option:has-text("${optionText}")`
    )
    .first()
    .click();
}

/**
 * Confirm a modal dialog
 * @param {import('@playwright/test').Page} page
 * @param {string} buttonText - Text of the confirm button (default: 'OK')
 */
async function confirmModal(page, buttonText = "OK") {
  const modal = page.locator(SELECTORS.modal);
  await modal.waitFor({ state: "visible" });
  await modal.locator(`button:has-text("${buttonText}")`).click();
  await modal.waitFor({ state: "hidden" });
}

/**
 * Dismiss a modal dialog
 * @param {import('@playwright/test').Page} page
 */
async function dismissModal(page) {
  const modal = page.locator(SELECTORS.modal);
  if (await modal.isVisible()) {
    await modal.locator('button:has-text("Cancel"), .ant-modal-close').click();
    await modal.waitFor({ state: "hidden" }).catch(() => {});
  }
}

/**
 * Check for success message/notification
 * @param {import('@playwright/test').Page} page
 * @param {string} [text] - Optional specific message text to look for
 */
async function expectSuccessMessage(page, text) {
  const successLocator = text
    ? page.locator(
        `.ant-message-success:has-text("${text}"), .ant-notification-notice:has-text("${text}")`
      )
    : page.locator(
        ".ant-message-success, .ant-notification-notice-success, .ant-notification-notice-info"
      );
  await expect(successLocator.first()).toBeVisible({ timeout: 10000 });
}

/**
 * Check for error message/notification
 * @param {import('@playwright/test').Page} page
 * @param {string} [text] - Optional specific message text to look for
 */
async function expectErrorMessage(page, text) {
  const errorLocator = text
    ? page.locator(
        `.ant-message-error:has-text("${text}"), .ant-notification-notice-error:has-text("${text}")`
      )
    : page.locator(
        ".ant-message-error, .ant-notification-notice-error, .ant-form-item-explain-error"
      );
  await expect(errorLocator.first()).toBeVisible({ timeout: 10000 });
}

/**
 * Navigate through pagination
 * @param {import('@playwright/test').Page} page
 * @param {number} pageNumber
 */
async function goToPage(page, pageNumber) {
  await page
    .locator(`${SELECTORS.tablePagination} .ant-pagination-item`)
    .filter({ hasText: String(pageNumber) })
    .click();
  await waitForContentLoad(page);
}

/**
 * Check that the breadcrumb shows the expected path
 * @param {import('@playwright/test').Page} page
 * @param {string[]} expectedPath
 */
async function expectBreadcrumb(page, expectedPath) {
  for (const crumb of expectedPath) {
    await expect(
      page.locator(`${SELECTORS.breadcrumb}:has-text("${crumb}")`)
    ).toBeVisible();
  }
}

module.exports = {
  navigateViaSidebar,
  waitForContentLoad,
  waitForTableLoad,
  getTableRowCount,
  searchInTable,
  clickTableRowAction,
  fillSelect,
  confirmModal,
  dismissModal,
  expectSuccessMessage,
  expectErrorMessage,
  goToPage,
  expectBreadcrumb,
};
