import { test, expect } from '@playwright/test';

test.describe('Sauce Labs Demo - Backpack Purchase Flow', () => {
  const baseURL = 'https://www.saucedemo.com/';
  const username = 'standard_user';
  const password = 'secret_sauce';

  test('should sign in, add Sauce Labs Backpack to cart, and checkout successfully', async ({ page }) => {
    // Navigate to the application
    await page.goto(baseURL);
    
    // Verify we're on the login page
    await expect(page).toHaveTitle(/Swag Labs/);
    
    // Sign in with valid credentials
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');
    
    // Wait for inventory page to load
    await page.waitForURL('**/inventory.html');
    await expect(page).toHaveTitle(/Swag Labs/);
    
    // Verify we're logged in by checking for inventory items
    await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();
    
    // Find and add Sauce Labs Backpack to cart
    const backpackAddButton = page.locator('//div[contains(text(), "Sauce Labs Backpack")]/ancestor::div[@class="inventory_item"]//button');
    await expect(backpackAddButton).toBeVisible();
    await backpackAddButton.click();
    
    // Verify the product was added to cart
    await expect(backpackAddButton).toHaveText('Remove');
    
    // Verify cart badge shows 1 item
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('1');
    
    // Click on cart icon to view cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // Verify Sauce Labs Backpack is in the cart
    const cartItem = page.locator('//div[contains(text(), "Sauce Labs Backpack")]');
    await expect(cartItem).toBeVisible();
    
    // Verify the product details in cart
    const productInCart = page.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Backpack' });
    await expect(productInCart).toBeVisible();
    
    // Click checkout button
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // Fill in checkout information
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    
    // Click Continue
    await page.click('[data-test="continue"]');
    await page.waitForURL('**/checkout-step-two.html');
    
    // Verify product is still in checkout overview
    await expect(page.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Backpack' })).toBeVisible();
    
    // Verify item quantity
    const itemQuantity = page.locator('[data-test="item-quantity"]').first();
    await expect(itemQuantity).toContainText('1');
    
    // Click Finish to complete order
    await page.click('[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
    
    // Verify order completion message
    const completionMessage = page.locator('[data-test="complete-header"]');
    await expect(completionMessage).toBeVisible();
    await expect(completionMessage).toContainText('Thank you for your order');
    
    // Verify the order confirmation page is displayed
    const confirmationContainer = page.locator('[data-test="checkout-complete-container"]');
    await expect(confirmationContainer).toBeVisible();
    
    console.log('✅ Successfully completed purchase of Sauce Labs Backpack');
  });

  test('should verify Backpack product details before adding to cart', async ({ page }) => {
    // Navigate and login
    await page.goto(baseURL);
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // Find Sauce Labs Backpack product
    const backpackItem = page.locator('//div[contains(text(), "Sauce Labs Backpack")]/ancestor::div[@class="inventory_item"]');
    await expect(backpackItem).toBeVisible();
    
    // Verify product details
    const productName = backpackItem.locator('[data-test="inventory-item-name"]');
    const productPrice = backpackItem.locator('[data-test="inventory-item-price"]');
    
    await expect(productName).toContainText('Sauce Labs Backpack');
    await expect(productPrice).toBeVisible();
    
    // Verify price is visible
    const priceText = await productPrice.textContent();
    expect(priceText).toMatch(/\$/);
    
    console.log('✅ Successfully verified Sauce Labs Backpack product details');
  });
});
