// spec: specs/customer-registration-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/index';

test.describe('Customer Registration', () => {
  test('Page loads correctly with all major sections and actions', async ({ authenticatedPage }) => {
    await authenticatedPage.goto('https://kcisuatlocal.kbzms.com/#/general/registration/customer-reg/create-new-customer');

    await expect(authenticatedPage.getByText(/back to customer listing/i).first()).toBeVisible();
    await expect(authenticatedPage.getByRole('heading', { name: 'Basic Details' })).toBeVisible();
    await expect(authenticatedPage.getByRole('tab', { name: 'Contact Details' })).toBeVisible();
    await expect(authenticatedPage.getByRole('tab', { name: 'Address Details' })).toBeVisible();
    await expect(authenticatedPage.getByRole('heading', { name: 'Additional Details' })).toBeVisible();
    await expect(authenticatedPage.getByRole('button', { name: 'Save' }).last()).toBeVisible();
    await expect(authenticatedPage.getByRole('button', { name: 'Close' })).toBeVisible();
  });
});
