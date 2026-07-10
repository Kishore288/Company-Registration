import { test, expect, Page, Locator } from '@playwright/test';

/**
 * The Angular ng-http-loader spinner (#spinner) is transient — it can appear
 * and disappear multiple times as the SPA fires background requests, even
 * after networkidle has already resolved. It intercepts pointer events while
 * visible, so any click attempted while it's up will hang until it clears.
 * Wait for it to be gone immediately before clicking, not just after load.
 */
async function waitForSpinnerGone(page: Page) {
  const spinner = page.locator('#spinner');
  try {
    await spinner.waitFor({ state: 'hidden', timeout: 15000 });
  } catch {
    // Spinner may not be present at all on some screens — that's fine.
  }
}

async function safeClick(page: Page, locator: Locator) {
  await waitForSpinnerGone(page);
  await locator.click();
}

test('Create Motor Quotation', async ({ page }) => {

  // Login
  await page.goto('https://kbzms-iuat.kgisl.com/#/auth/login');

  if (await page.getByRole('button', { name: /ok/i }).count()) {
    await safeClick(page, page.getByRole('button', { name: /ok/i }));
  }

  await page.getByPlaceholder(/enter username/i).fill('ADMIN');
  await page.getByPlaceholder(/enter password/i).fill('Admin@123');

  await safeClick(page, page.getByRole('button', { name: /sign in/i }));
  await expect(page.getByText(/Good Day/i)).toBeVisible({ timeout: 40000 });

  // Open Quotation
  await page.getByRole('combobox', { name: 'Search', exact: true }).fill('Quotation');
  await safeClick(page, page.getByText('Transaction > Quotation'));

  await expect(page).toHaveURL(/quotation-listing/i, { timeout: 20000 });
  await expect(page.getByRole('heading', { name: 'Quotation Listing' })).toBeVisible();

  // Issue Quotation
  await safeClick(page, page.getByRole('button', { name: /Issue Quotation/i }));

  // Sales Channel
  await safeClick(page, page.getByRole('combobox', { name: 'Sales Channel' }));
  await safeClick(
    page,
    page.locator('span').filter({ hasText: 'Individual Agents Sales (1)' }).first()
  );

  // Agent Code
  await safeClick(
    page,
    page.locator('mat-form-field').filter({ hasText: 'Agent Code *search' }).locator('mat-icon')
  );

  await page.getByRole('textbox', { name: 'Search Value' }).fill('AJITH');
  await safeClick(page, page.getByRole('button', { name: 'Search' }));
  const agentRow = page.getByRole('cell', { name: 'AJITH' });
  await agentRow.waitFor({ state: 'visible', timeout: 10000 });
  await agentRow.dblclick();

  // Participant Type
  await safeClick(page, page.getByRole('combobox', { name: 'Participant Type' }));
  await safeClick(page, page.getByText('Individual', { exact: true }));

  // Customer Search — this field requires selecting an actual customer record
  // via the search dialog (like Agent Code above). Typing text directly into
  // it does not satisfy the underlying reactive form control, which is why
  // "Next" was previously blocked and the Risk tab never became selected.
  await safeClick(
    page,
    page.locator('mat-form-field').filter({ hasText: 'Insured Name' }).locator('mat-icon')
  );

  await page.getByRole('textbox', { name: 'Search Value' }).fill('Bharathwaj');
  await safeClick(page, page.getByRole('button', { name: 'Search' }));
  const customerRow = page.getByRole('cell', { name: /Bharathwaj/i }).first();
  await customerRow.waitFor({ state: 'visible', timeout: 10000 });
  await customerRow.dblclick();

  // Class
  await safeClick(page, page.getByRole('combobox', { name: 'Class', exact: true }));
  await safeClick(page, page.locator('span').filter({ hasText: 'Motor (M)' }).first());

  // Servicing Branch
  await safeClick(page, page.getByRole('combobox', { name: 'Servicing Branch' }));
  await safeClick(page, page.getByText('Head office (HO) (HO)'));

  // Policy Currency
  await safeClick(page, page.getByRole('combobox', { name: 'Policy Currency' }));
  await safeClick(page, page.getByText('MMK (MMK)'));

  // Number of Duration
  await page.getByRole('textbox', { name: 'Number of Duration' }).fill('12');

  // Policy Type
  await safeClick(page, page.getByRole('combobox', { name: 'Policy Type' }));
  await safeClick(page, page.getByText('MOTOR - INDIVIDUAL'));

  // Next
  await safeClick(page, page.getByRole('button', { name: 'Next' }));

  // Surface a blocking validation error clearly instead of silently hanging
  // on the Risk-tab assertion below if the form didn't actually advance.
  const riskTab = page.getByRole('tab', { name: /risk/i });
  const validationError = page.locator('mat-error').first();

  await Promise.race([
    expect(riskTab).toHaveAttribute('aria-selected', 'true', { timeout: 15000 }),
    expect(validationError).toBeVisible({ timeout: 15000 }),
  ]).catch(() => {});

  if (await validationError.isVisible().catch(() => false)) {
    const messages = await validationError.allTextContents();
    throw new Error(`Navigation blocked by validation error(s): ${messages.join(', ')}`);
  }

  await expect(riskTab).toHaveAttribute('aria-selected', 'true', { timeout: 5000 });

  await page.waitForTimeout(5000);
  const randomDigit = Math.floor(Math.random() * 9) + 1;
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
  const vehicleNo = `KDF-${randomDigit}H${randomFourDigits}`;

  const plateNo = page.locator('input[formcontrolname="plateNo"]');
  await plateNo.waitFor({ state: 'visible', timeout: 10000 });
  await plateNo.fill(vehicleNo);

  console.log(vehicleNo);


// Click the Fuel Type dropdown
await page.locator('mat-select[formcontrolname="fuelType"]').click();

// Wait for the dropdown options
await page.locator('mat-option').first().waitFor({ state: 'visible' });

// Select the first option
await page.locator('mat-option').first().click();

await page.locator('mat-option span.mat-option-text')
  .filter({ hasText: 'Engine' })
  .click();

  await page.waitForSelector('mat-option', { state: 'visible' });

await page.getByRole('option', { name: 'Motor Private (VT01)' }).click();

await page.waitForSelector('mat-option', { state: 'visible' });

await page.locator('mat-option')
    .filter({ hasText: 'Private Car' })
    .click();

    // Click the Cover Type dropdown
await page.locator('mat-select[formcontrolname="coverType"]').click();

// Select the first option
// Select the first Cover Type
await page.locator('mat-option').first().click();

// Click the Make & Model Search icon
await page.getByRole('button', { name: 'Search' }).click();

// Wait for dialog
await page.locator('mat-dialog-container').waitFor({ state: 'visible' });

// Enter Audi
await page.locator('input[formcontrolname="makeValue"]').fill('Audi');

// Click Search in the popup
await page.locator('mat-dialog-container')
    .getByRole('button', { name: 'Search' })
    .click();

// Wait for the first AUDI result
const audiResult = page.locator('table tbody tr').filter({
    hasText: 'AUDI'
}).first();

await audiResult.waitFor({ state: 'visible' });

// Double-click the AUDI row
await audiResult.dblclick();
// Generate a random Chassis Number like CHE4597
const randomChassisNo = `CHE${Math.floor(1000 + Math.random() * 9000)}`;

// Click and fill the Chassis Number field
await page.locator('input[formcontrolname="chassisNo"]').click();
await page.locator('input[formcontrolname="chassisNo"]').fill(randomChassisNo);

console.log(`Chassis No: ${randomChassisNo}`);


const randomEngineNo = `ENGR${Date.now().toString().slice(-8)}`;

await page.locator('input[formcontrolname="engineNo"]').fill(randomEngineNo);

console.log(randomEngineNo);
await page.locator('mat-datepicker-toggle button').click();

// Click the year
await page.getByRole('button', { name: '2021' }).click();

// Click Delete icon
await page.locator('button:has(.bx-trash)').first().click();

// Wait for popup
await page.locator('mat-dialog-container').waitFor({ state: 'visible' });

// Click Yes, Delete
await page.getByRole('button', { name: 'Yes, Delete' }).click();


const marketValue = page.locator('input[formcontrolname="estimateValue"]');

await marketValue.click();
await marketValue.press('Control+A');
await marketValue.fill('77000000');
const nextButton = page.getByRole('button', { name: 'Next' });

await nextButton.scrollIntoViewIfNeeded();
await expect(nextButton).toBeEnabled();
await nextButton.click();


// Open the date picker


});