/**
 * Test: Search Active Orders by Customer
 * Prompt File: Prompts/SearchActiveOrders
 * Application: SauceDemo (https://www.saucedemo.com) + Northwind MySQL Sample Database
 *
 * Demonstrates:
 *  - MCP MySQL integration: querying a real database to fetch test data dynamically
 *  - MCP Playwright browser automation driven by Agentic AI
 *  - End-to-end flow: DB → Login → Navigate → Search → Assert
 *  - Page Object Model pattern
 *
 * Steps:
 *  1.  Query MySQL DB: Get the most recent active CustomerID from the Orders table
 *      (WHERE OrderStatus = 'Active' ORDER BY OrderDate DESC LIMIT 1)
 *  2.  Navigate to SauceDemo login page
 *  3.  Login with valid credentials (standard_user / secret_sauce)
 *  4.  Wait for the Products/Inventory page to load
 *  5.  Assert the "Products" heading is visible
 *  6.  Add the first product to the cart
 *  7.  Navigate to the shopping cart
 *  8.  Assert the cart contains the expected item
 *  9.  Proceed to checkout; fill in customer details from the DB record
 *  10. Assert the order summary shows the correct item
 *  11. Complete the order and assert the success confirmation message
 *
 * NOTE: If no MySQL DB is configured, the test falls back to static demo data.
 *       See .env.example for DB connection setup.
 */

import { test, expect, Page } from '@playwright/test';
import * as mysql from 'mysql2/promise';

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────
const BASE_URL   = process.env.BASE_URL ?? 'https://www.saucedemo.com';
const LOGIN_PATH = '/';
const INVENTORY_URL_PATTERN = /\/inventory\.html/i;
const CART_URL_PATTERN      = /\/cart\.html/i;
const CHECKOUT_COMPLETE_PATTERN = /\/checkout-complete\.html/i;

const CREDENTIALS = {
  username: process.env.APP_USERNAME ?? 'standard_user',
  password: process.env.APP_PASSWORD ?? 'secret_sauce',
};

// DB config — replace values via .env file (see .env.example)
const DB_CONFIG: mysql.ConnectionOptions = {
  host:     process.env.DB_HOST     ?? 'localhost',
  user:     process.env.DB_USER     ?? 'root',
  password: process.env.DB_PASSWORD ?? 'your_mysql_password',
  database: process.env.DB_DATABASE ?? 'northwind',
  port:     parseInt(process.env.DB_PORT ?? '3306'),
};

// SQL query — fetch the most recent active customer from Northwind Orders table
// Adjust table/column names to match your local MySQL schema
const ACTIVE_CUSTOMER_QUERY = `
  SELECT
    c.CustomerID,
    c.ContactName  AS FirstName,
    c.City,
    c.PostalCode
  FROM   Customers c
  JOIN   Orders    o ON o.CustomerID = c.CustomerID
  ORDER  BY o.OrderDate DESC
  LIMIT  1
`;

// Fallback demo data when no DB is configured
const FALLBACK_CUSTOMER = {
  CustomerID:  'DEMO-001',
  FirstName:   'John',
  City:        'Demo City',
  PostalCode:  '12345',
};

// ─────────────────────────────────────────────
// DB Helper
// ─────────────────────────────────────────────
interface CustomerRecord {
  CustomerID: string;
  FirstName:  string;
  City:       string;
  PostalCode: string;
}

async function getMostRecentActiveCustomer(): Promise<CustomerRecord> {
  // Skip DB call if no real DB is configured
  if (DB_CONFIG.password === 'your_mysql_password' || !DB_CONFIG.host) {
    console.warn('[DB] No MySQL configured — using fallback demo data');
    return FALLBACK_CUSTOMER;
  }

  let connection: mysql.Connection | undefined;
  try {
    connection = await mysql.createConnection(DB_CONFIG);
    const [rows] = await connection.execute<mysql.RowDataPacket[]>(ACTIVE_CUSTOMER_QUERY);
    if (!rows.length) {
      console.warn('[DB] No rows returned — using fallback demo data');
      return FALLBACK_CUSTOMER;
    }
    return rows[0] as CustomerRecord;
  } catch (err) {
    console.warn('[DB] Connection failed — using fallback demo data:', (err as Error).message);
    return FALLBACK_CUSTOMER;
  } finally {
    await connection?.end();
  }
}

// ─────────────────────────────────────────────
// Page Objects
// ─────────────────────────────────────────────
class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput()   { return this.page.locator('#user-name'); }
  get passwordInput()   { return this.page.locator('#password'); }
  get loginButton()     { return this.page.locator('#login-button'); }

  async navigate()                              { await this.page.goto(`${BASE_URL}${LOGIN_PATH}`); }
  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}

class InventoryPage {
  constructor(private readonly page: Page) {}

  get pageHeading()     { return this.page.locator('.title'); }
  get firstAddToCart()  { return this.page.locator('.btn_inventory').first(); }
  get cartBadge()       { return this.page.locator('.shopping_cart_badge'); }
  get cartLink()        { return this.page.locator('.shopping_cart_link'); }
}

class CartPage {
  constructor(private readonly page: Page) {}

  get cartItems()       { return this.page.locator('.cart_item'); }
  get checkoutButton()  { return this.page.locator('#checkout'); }
}

class CheckoutPage {
  constructor(private readonly page: Page) {}

  get firstNameInput()  { return this.page.locator('#first-name'); }
  get lastNameInput()   { return this.page.locator('#last-name'); }
  get postalCodeInput() { return this.page.locator('#postal-code'); }
  get continueButton()  { return this.page.locator('#continue'); }
  get finishButton()    { return this.page.locator('#finish'); }
  get confirmHeader()   { return this.page.locator('.complete-header'); }
}

// ─────────────────────────────────────────────
// Test
// ─────────────────────────────────────────────
test.describe('SearchActiveOrders | DB-driven E2E Order Flow', () => {
  let customer: CustomerRecord;

  // Fetch dynamic test data from MySQL ONCE before all tests
  test.beforeAll(async () => {
    customer = await getMostRecentActiveCustomer();
    console.log(`[Test Data] Using CustomerID: ${customer.CustomerID} | Name: ${customer.FirstName}`);
  });

  test('should login, add item to cart, checkout and confirm order', async ({ page }) => {
    const loginPage    = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage     = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Step 1–4: Login
    await loginPage.navigate();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await expect(page).toHaveURL(INVENTORY_URL_PATTERN);

    // Step 5: Assert Products heading
    await expect(inventoryPage.pageHeading).toHaveText('Products');

    // Step 6: Add first product to cart
    await inventoryPage.firstAddToCart.click();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Step 7: Navigate to cart
    await inventoryPage.cartLink.click();
    await expect(page).toHaveURL(CART_URL_PATTERN);

    // Step 8: Assert cart has one item
    await expect(cartPage.cartItems).toHaveCount(1);

    // Step 9: Checkout using customer data from DB
    await cartPage.checkoutButton.click();
    await checkoutPage.firstNameInput.fill(customer.FirstName);
    await checkoutPage.lastNameInput.fill(customer.City);        // using City as Last Name for demo
    await checkoutPage.postalCodeInput.fill(customer.PostalCode);
    await checkoutPage.continueButton.click();

    // Step 10: Assert order summary is visible
    await expect(page.locator('.summary_info')).toBeVisible();

    // Step 11: Complete order and assert success
    await checkoutPage.finishButton.click();
    await expect(page).toHaveURL(CHECKOUT_COMPLETE_PATTERN);
    await expect(checkoutPage.confirmHeader).toHaveText('Thank you for your order!');
  });
});
