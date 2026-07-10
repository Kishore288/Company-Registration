import { test, expect, Page } from '@playwright/test';
import { CONFIG } from './testdata';
import { loadCredentials, appendRunResult } from './excelhelper';
import { buildCompanyTestData } from './datagenerator';

/**
 * End-to-end test: creates a new Company record in KBZMS with unique,
 * realistic test data, then verifies it appears in the Company Master
 * listing and records the generated Company Code back to Excel.
 */
test('Create new company registration and capture generated Company Code', async ({ page }) => {
  test.setTimeout(CONFIG.TEST_TIMEOUT_MS);

  const credentials = loadCredentials(CONFIG.EXCEL_PATH, CONFIG.SHEET_NAME);
  const testData = buildCompanyTestData();

  await test.step('Log in', async () => {
    await login(page, credentials.url, credentials.userName, credentials.password);
  });

  await test.step('Navigate to Company Master → New Registration', async () => {
    await navigateToNewCompanyForm(page);
  });

  await test.step('Fill company details and save contact info', async () => {
    await fillCompanyDetails(page, testData);
  });

  await test.step('Fill address details and save', async () => {
    await fillAddressDetails(page, credentials.township, testData.street);
  });

  await test.step('Final save of the registration form', async () => {
    await clickVisibleSaveButton(page);
  });

  console.log('Generated test data:', testData);

  const companyCode = await test.step('Search Company Master and capture Company Code', async () => {
    return searchAndGetCompanyCode(page, testData.companyName);
  });

  await test.step('Persist result to Excel', async () => {
    if (!companyCode) {
      throw new Error('Company Code was not found after search — cannot write result to Excel.');
    }
    appendRunResult(CONFIG.EXCEL_PATH, CONFIG.SHEET_NAME, testData.companyName, companyCode);
  });
});

// ─────────────────────────────────────────────────────────────
// Step implementations
// ─────────────────────────────────────────────────────────────

async function login(page: Page, url: string, userName: string, password: string) {
  await page.goto(url);
  await page.getByRole('textbox', { name: 'Username' }).fill(userName);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
}

async function navigateToNewCompanyForm(page: Page) {
  await page.getByRole('combobox', { name: 'Search' }).fill('custom');
  await page.getByText('Registration > Customer/Company', { exact: true }).click();
  await page.getByText('Company Master').click();

  await page.getByRole('button', { name: 'Click for New Registration ' }).click();
  await page.getByRole('menuitem', { name: 'Company' }).click();
}

async function fillCompanyDetails(
  page: Page,
  data: { companyBranch: string; companyName: string; dicaNo: string; mobileNo: string }
) {
  await page.getByRole('textbox', { name: 'Company Branch' }).fill(data.companyBranch);
  await page.getByRole('textbox', { name: 'Company Name' }).fill(data.companyName);
  await page.getByRole('textbox', { name: 'DICA No.' }).fill(data.dicaNo);

  await page.getByRole('combobox', { name: 'Company Type' }).click();
  await page.getByText('PRIVATE COMPANIES (02)').click();

  await page.getByRole('combobox', { name: 'Contact Code' }).click();
  await page.getByText('(Phone No)', { exact: true }).click();

  await page.getByRole('textbox', { name: 'Contact Value' }).fill(data.mobileNo);

  await page.getByLabel('Contact Details').getByRole('button', { name: 'Save' }).click();
}

async function fillAddressDetails(page: Page, township: string, street: string) {
  await page.getByRole('textbox', { name: 'Street' }).fill(street);

  await page.getByRole('combobox', { name: 'Country' }).click();
  await page.getByRole('option', { name: 'MYANMAR' }).click();

  const townshipInput = page.locator("mat-form-field:has-text('Township') input");
  await townshipInput.click();
  await townshipInput.fill(township);

  // Wait for the autocomplete panel to populate, then select the first suggestion.
  await page.waitForTimeout(5000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(5000);

  await page.getByLabel('Address').getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(5000);
}

/**
 * The form re-uses the "Save" label across multiple sections.
 * This clicks whichever "Save" button is currently visible/interactable
 * rather than relying on a container scope that may not always exist.
 */
async function clickVisibleSaveButton(page: Page) {
  const saveButtons = page.getByRole('button', { name: 'Save' });
  const count = await saveButtons.count();

  for (let i = 0; i < count; i++) {
    const button = saveButtons.nth(i);
    if (await button.isVisible()) {
      await button.click();
      return;
    }
  }

  throw new Error('No visible Save button found.');
}

async function searchAndGetCompanyCode(page: Page, companyName: string): Promise<string | undefined> {
  await page.getByRole('tab', { name: 'Company Master' }).click();

  await page.getByRole('textbox', { name: 'Search' }).fill(companyName);
  await page.locator('button[mattooltip="Search"]').click();

  const companyCodeCell = page
    .locator('td.mat-column-companyCode span.fixed-width')
    .first();

  await expect(companyCodeCell).toBeVisible({ timeout: 15000 });

  return (await companyCodeCell.textContent())?.trim();
}