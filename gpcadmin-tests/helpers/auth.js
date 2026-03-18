/**
 * Authentication helpers for login/logout operations
 */

const { expect } = require("@playwright/test");
const { DEFAULT_ACCOUNT, TIMEOUTS } = require("./constants");

/**
 * Login with the given credentials
 * @param {import('@playwright/test').Page} page
 * @param {object} account - { email, password }
 */
async function login(page, account = DEFAULT_ACCOUNT) {
  await page.goto("/login");
  await page.waitForLoadState("networkidle");

  // Fill login form
  const usernameInput = page.locator(
    'input[placeholder="Enter Username"], input[type="text"]'
  );
  const passwordInput = page.locator(
    'input[placeholder="Enter Password"], input[type="password"]'
  );

  await usernameInput.first().fill(account.email);
  await passwordInput.first().fill(account.password);

  // Click login button
  await page.locator('button:has-text("Login"), button[type="submit"]').click();

  // Wait for redirect to dashboard
  await page.waitForURL("**/dashboard**", { timeout: TIMEOUTS.pageLoad });
}

/**
 * Login using a demo account quick-login button
 * @param {import('@playwright/test').Page} page
 * @param {string} roleText - The role text visible on the demo button
 */
async function loginWithDemoButton(page, roleText) {
  await page.goto("/login");
  await page.waitForLoadState("networkidle");

  // Click the demo account button matching the role
  await page.locator(`text=${roleText}`).first().click();

  // Wait for redirect to dashboard
  await page.waitForURL("**/dashboard**", { timeout: TIMEOUTS.pageLoad });
}

/**
 * Logout from the application
 * @param {import('@playwright/test').Page} page
 */
async function logout(page) {
  // Look for user avatar/dropdown in header
  const userMenu = page.locator(
    ".ant-dropdown-trigger, .ant-avatar, .user-menu"
  );
  if (await userMenu.first().isVisible()) {
    await userMenu.first().click();
    await page.locator('text="Logout"').click();
    await page.waitForURL("**/login**", { timeout: TIMEOUTS.pageLoad });
  }
}

/**
 * Check if the user is currently logged in
 * @param {import('@playwright/test').Page} page
 * @returns {Promise<boolean>}
 */
async function isLoggedIn(page) {
  const currentUrl = page.url();
  return !currentUrl.includes("/login");
}

module.exports = { login, loginWithDemoButton, logout, isLoggedIn };
