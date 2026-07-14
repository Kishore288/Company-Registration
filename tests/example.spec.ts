import { test, expect } from '@playwright/test';

test('logs in with visible credentials and completes checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const usernameText = await page.locator('[data-test="login-credentials"]').innerText();
  const passwordText = await page.locator('[data-test="login-password"]').innerText();
  const username = usernameText.split('\n').find(line => line.trim() === 'standard_user');
const passwordLines = passwordText.split('\n');
const password = passwordLines[passwordLines.length - 1].trim();

  expect(username, 'standard_user should be listed on the login page').toBeTruthy();
  expect(password, 'password should be listed on the login page').toBe('secret_sauce');

  await page.getByPlaceholder('Username').fill(username!);
  await page.getByPlaceholder('Password').fill(password!);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');

  const firstProduct = page.locator('[data-test="inventory-item"]').first();
  const productName = await firstProduct.locator('[data-test="inventory-item-name"]').innerText();

  await firstProduct.getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(productName);
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Test');
  await page.locator('[data-test="lastName"]').fill('User');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(productName);
  await expect(page.locator('[data-test="total-label"]')).toBeVisible();

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  await expect(page.locator('[data-test="complete-text"]')).toContainText('Your order has been dispatched');
});