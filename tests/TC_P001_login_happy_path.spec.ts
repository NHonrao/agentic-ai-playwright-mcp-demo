/**
 * Test Case ID : TC_P001
 * Title        : Login with valid credentials (Happy Path)
 * Application  : SauceDemo — https://www.saucedemo.com (public demo e-commerce site)
 * Type         : Smoke
 *
 * Demonstrates:
 *  - MCP Playwright browser automation (Agentic AI drove this test interactively)
 *  - Page Object Model pattern
 *  - Environment variable injection for credentials
 *
 * Steps:
 *  1. Navigate to the SauceDemo login page
 *  2. Enter valid username: standard_user
 *  3. Enter valid password: secret_sauce
 *  4. Click the "Login" button
 *
 * Expected:
 *  - User is authenticated and redirected to the Products page
 *  - "Swag Labs" title is visible in the header
 *  - Shopping cart icon is visible
 *  - Burger menu button is present
 */

import { test, expect, Page } from '@playwright/test';

// ─────────────────────────────────────────────
// Constants — loaded from .env (never hard-coded in CI)
// ─────────────────────────────────────────────
const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';
const PRODUCTS_URL_PATTERN = /\/inventory\.html/i;

const CREDENTIALS = {
  username: process.env.APP_USERNAME ?? 'standard_user',
  password: process.env.APP_PASSWORD ?? 'secret_sauce',
};

// ─────────────────────────────────────────────
// Page Objects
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

  async navigate() {
    await this.page.goto(BASE_URL);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

class ProductsPage {
  constructor(private readonly page: Page) {}

  get pageTitle() {
    return this.page.locator('.title');
  }

  get headerLogo() {
    return this.page.locator('.app_logo');
  }

  get cartIcon() {
    return this.page.locator('.shopping_cart_link');
  }

  get burgerMenuButton() {
    return this.page.locator('#react-burger-menu-btn');
  }

  get productList() {
    return this.page.locator('.inventory_item');
  }
}

// ─────────────────────────────────────────────
// Tests
// ─────────────────────────────────────────────
test.describe('TC_P001 | SauceDemo Login — Happy Path', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigate();
  });

  test('should redirect to Products page after valid login', async ({ page }) => {
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await expect(page).toHaveURL(PRODUCTS_URL_PATTERN);
  });

  test('should display the Products page title after login', async ({ page }) => {
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await expect(productsPage.pageTitle).toHaveText('Products');
  });

  test('should display the Swag Labs header logo after login', async ({ page }) => {
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await expect(productsPage.headerLogo).toHaveText('Swag Labs');
  });

  test('should display the shopping cart icon after login', async ({ page }) => {
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await expect(productsPage.cartIcon).toBeVisible();
  });

  test('should display at least one product on the inventory page', async ({ page }) => {
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await expect(productsPage.productList.first()).toBeVisible();
    const count = await productsPage.productList.count();
    expect(count).toBeGreaterThan(0);
  });
});
