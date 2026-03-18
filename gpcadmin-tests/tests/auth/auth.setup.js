/**
 * Authentication setup - saves browser state for reuse across tests
 */

const { test: setup } = require("@playwright/test");
const { login } = require("../../helpers/auth");
const { DEFAULT_ACCOUNT } = require("../../helpers/constants");

setup("authenticate as system admin", async ({ page }) => {
  await login(page, DEFAULT_ACCOUNT);

  // Save signed-in state for reuse
  await page.context().storageState({ path: "./fixtures/auth-state.json" });
});
