import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://kcisuatlocal.kbzms.com/#/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('ADMIN');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin@12345');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.locator('#sidebarCollapse').click();
  await page.locator('a').filter({ hasText: 'Registration' }).first().click();
  await page.getByRole('link', { name: ' Customer/Company' }).click();
  await page.getByRole('button', { name: 'Click for New Registration ' }).click();
  await page.getByRole('menuitem', { name: 'Customer' }).click();
  await expect(page.getByLabel('breadcrumb').getByRole('heading')).toContainText('Customer/Company');
  await page.getByText('ADMINADMINADMINLast Login:01/').click();
  await page.locator('a').filter({ hasText: 'Sign Out' }).click();
});