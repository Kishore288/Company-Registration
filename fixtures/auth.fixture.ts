import { test as base, expect, Page } from '@playwright/test';

// Define the fixture type
type AuthFixtures = {
    authenticatedPage: Page;
};

// Extend base test with the auth fixture
export const test = base.extend<AuthFixtures>({
    authenticatedPage: async ({ page }, use) => {
        // Setup: perform login
        await page.goto('https://kcisuatlocal.kbzms.com/#/auth/login');
        await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
        await page.getByRole('textbox', { name: 'Username' }).fill('ADMIN');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
        await page.getByRole('textbox', { name: 'Password' }).fill('Admin@12345');
        await page.getByRole('button', { name: 'Sign In' }).click();

        await expect(page.getByRole('heading', { name: /Good Day/i })).toBeVisible({ timeout: 15000 });

        // Provide the logged-in page to the test
        await use(page);

        // Teardown (optional): runs after test completes
        try {
            const profileMenu = page.getByText(/Last Login/i).first();
            if (await profileMenu.isVisible().catch(() => false)) {
                await profileMenu.click();
            }

            const signOutLink = page.locator('a').filter({ hasText: 'Sign Out' }).first();
            if (await signOutLink.isVisible().catch(() => false)) {
                await signOutLink.click();
            }
        } catch {
            // Ignore teardown issues and close the page.
        } finally {
            await page.close();
        }
    },
});

export { expect };