/**
 * Test Case ID : TC_N001
 * Title        : Login blocked when password field is left empty
 * Application  : SauceDemo — https://www.saucedemo.com (public demo e-commerce site)
 * Type         : Regression
 *
 * Demonstrates:
 *  - Negative test pattern using Page Object Model
 *  - MCP Playwright browser exploration to identify exact error locators
 *  - Assertion that user stays on login page and sees a descriptive error
 *
 * Steps:
 *  1. Navigate to the SauceDemo login page
 *  2. Enter a valid username (standard_user) in the username field
 *  3. Leave the password field empty
 *  4. Click the "Login" button
 *
 * Expected:
 *  - User remains on the login page (URL does NOT change to /inventory.html)
 *  - An inline error message is displayed: "Epic sadface: Password is required"
 *  - Username field retains the entered value
 *  - Password field remains empty
 */

import { test, expect, Page } from '@playwright/test';

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────
const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';
const PRODUCTS_URL_PATTERN = /\/inventory\.html/i;
const EXPECTED_ERROR = 'Epic sadface: Password is required';

// ─────────────────────────────────────────────
// Page Object
// ─────────────────────────────────────────────
class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput() {
    return this.page.locator('#user-name');
  }

  get passwordInput() {
    return this.page.locator('#password');
  }

  get loginButton() {
    return this.page.locator('#login-button');
  }

  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  get errorIcon() {
    return this.page.locator('.error_icon');
  }

  async navigate() {
    await this.page.goto(BASE_URL);
  }

  async submitWithEmptyPassword(username: string) {
    await this.usernameInput.fill(username);
    // Intentionally leave password empty
    await this.passwordInput.fill('');
    await this.loginButton.click();
  }
}

// ─────────────────────────────────────────────
// Tests
// ─────────────────────────────────────────────
test.describe('TC_N001 | SauceDemo Login — Empty Password (Negative)', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('should remain on the login page when password is empty', async ({ page }) => {
    await loginPage.submitWithEmptyPassword('standard_user');
    await expect(page).not.toHaveURL(PRODUCTS_URL_PATTERN);
    await expect(page).toHaveURL(BASE_URL + '/');
  });

  test('should display the "Password is required" error message', async () => {
    await loginPage.submitWithEmptyPassword('standard_user');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(EXPECTED_ERROR);
  });

  test('should retain the username value after failed login attempt', async () => {
    await loginPage.submitWithEmptyPassword('standard_user');
    await expect(loginPage.usernameInput).toHaveValue('standard_user');
  });

  test('should keep the password field empty after failed login attempt', async () => {
    await loginPage.submitWithEmptyPassword('standard_user');
    await expect(loginPage.passwordInput).toHaveValue('');
  });
});
