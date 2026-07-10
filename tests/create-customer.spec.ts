import { test, expect } from '../fixtures/index';

test('verify congratulations message', async ({ authenticatedPage }) => {
    await authenticatedPage.locator('#sidebarCollapse').click();
    await authenticatedPage.locator('a').filter({ hasText: 'Registration' }).first().click();
    await authenticatedPage.getByRole('link', { name: ' Customer/Company' }).click();
    await authenticatedPage.getByRole('button', { name: 'Click for New Registration ' }).click();
    await authenticatedPage.getByRole('menuitem', { name: 'Customer' }).click();
    await expect(authenticatedPage.getByLabel('breadcrumb').getByRole('heading')).toContainText('Customer/Company');
});