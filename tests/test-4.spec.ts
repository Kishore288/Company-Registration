import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://kbzms-iuat.kgisl.com/#/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('ADMIN');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('A');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin@123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('combobox', { name: 'Search', exact: true }).click();
  await page.getByRole('combobox', { name: 'Search', exact: true }).fill('qua');
  await page.getByText('Underwriting > Quality Check').click();
  await page.goto('https://kbzms-iuat.kgisl.com/#/general/quot-policy/quotation');
  await page.getByRole('textbox', { name: 'Number of Duration' }).fill('12');
  await page.getByRole('textbox', { name: 'Vehicle No./Registration No.(' }).fill('EDFE2424');
  await page.locator('#mat-input-59').fill('audi');
  await page.getByRole('textbox', { name: 'Chassis Number' }).fill('DSD3442');
  await page.getByRole('textbox', { name: 'Engine No. / Electric Motor' }).fill('FEEF3242');
  await page.getByRole('textbox', { name: 'Market Value' }).fill('77000000');
  await page.getByRole('textbox', { name: 'Market Value' }).press('ControlOrMeta+-');
});