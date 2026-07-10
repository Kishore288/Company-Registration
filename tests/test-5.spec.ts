import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';

const EXCEL_PATH = '\\\\10.100.1.27\\kurnia\\QE\\Kishore S\\Playwright_KBZ\\Login URL.xlsx';

function loadExcelData(filePath: string, sheetName: string) {
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[sheetName];

  const getCell = (cellAddress: string): string => {
    const cell = sheet[cellAddress];
    return cell ? String(cell.v).trim() : '';
  };

  return {
    url: getCell('E3'),
    userName: getCell('E4'),
    password: getCell('E5'),
    township: getCell('E14'),
  };
}

function writeResultToExcel(
  filePath: string,
  sheetName: string,
  companyName: string,
  companyCode: string
) {
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[sheetName];

  let row = 3;
  let colH = `H${row}`;

  while (sheet[colH] && sheet[colH].v !== undefined && sheet[colH].v !== '') {
    row++;
    colH = `H${row}`;
  }

  const colI = `I${row}`;

  sheet[colH] = { t: 's', v: companyName };
  sheet[colI] = { t: 's', v: companyCode };

  const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1:A1');
  const cellRow = row - 1;
  if (cellRow > range.e.r) range.e.r = cellRow;
  if (8 > range.e.c) range.e.c = 8;
  sheet['!ref'] = XLSX.utils.encode_range(range);

  XLSX.writeFile(workbook, filePath);

  console.log(`Written to row ${row}: Company Name = ${companyName}, Company Code = ${companyCode}`);
}

// 20 Myanmar cities — Company Branch picks one at random each run
const MYANMAR_CITIES = [
  'Yangon', 'Mandalay', 'Naypyidaw', 'Bago', 'Mawlamyine',
  'Taunggyi', 'Pathein', 'Monywa', 'Meiktila', 'Myitkyina',
  'Pyay', 'Sittwe', 'Loikaw', 'Hpa-An', 'Dawei',
  'Myeik', 'Magway', 'Bhamo', 'Lashio', 'Kalaw',
];

function getRandomCity(): string {
  const index = Math.floor(Math.random() * MYANMAR_CITIES.length);
  return MYANMAR_CITIES[index];
}

// Realistic-looking base names — Company Name picks one and appends a unique suffix
const COMPANY_NAME_BASES = [
  'Company', 'Tata Company', 'Aditya Birla Group', 'KGISL',
  'Global Traders', 'Silver Star', 'Golden Dragon', 'Diamond Enterprises',
  'Sunrise Ventures', 'Blue Ocean Group', 'Everest Holdings', 'Royal Emerald',
];

function generateCompanyName(): string {
  const base = COMPANY_NAME_BASES[Math.floor(Math.random() * COMPANY_NAME_BASES.length)];
  const uniqueSuffix = Date.now().toString().slice(-5);
  const name = `${base} ${uniqueSuffix}`;
  return name.slice(0, 30);
}

function generateUniqueText(prefix: string, maxLength = 10): string {
  const ts = Date.now().toString(36).toUpperCase();
  const combined = (prefix + ts).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return combined.slice(0, maxLength);
}

function generateUniqueNumber(maxLength = 10): string {
  const ts = Date.now().toString();
  return ts.slice(-maxLength);
}

test('test', async ({ page }) => {
  test.setTimeout(120000);

  const data = loadExcelData(EXCEL_PATH, 'Login Creden');

  const companyBranch = getRandomCity();
  const companyName = generateCompanyName();
  const dicaNo = generateUniqueNumber(10);
  const mobileNo = generateUniqueNumber(10);
  const street = generateUniqueText('ST', 10);

  await page.goto(data.url);

  await page.getByRole('textbox', { name: 'Username' }).fill(data.userName);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.password);
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.getByRole('combobox', { name: 'Search' }).fill('custom');
  await page.getByText('Registration > Customer/Company', { exact: true }).click();
  await page.getByText('Company Master').click();

  await page.getByRole('button', { name: 'Click for New Registration ' }).click();
  await page.getByRole('menuitem', { name: 'Company' }).click();

  await page.getByRole('textbox', { name: 'Company Branch' }).fill(companyBranch);
  await page.getByRole('textbox', { name: 'Company Name' }).fill(companyName);
  await page.getByRole('textbox', { name: 'DICA No.' }).fill(dicaNo);

  await page.getByRole('combobox', { name: 'Company Type' }).click();
  await page.getByText('PRIVATE COMPANIES (02)').click();

  await page.getByRole('combobox', { name: 'Contact Code' }).click();
  await page.getByText('(Phone No)', { exact: true }).click();

  await page.getByRole('textbox', { name: 'Contact Value' }).fill(mobileNo);

  await page.getByLabel('Contact Details').getByRole('button', { name: 'Save' }).click();

  await page.getByRole('textbox', { name: 'Street' }).fill(street);

  await page.getByRole('combobox', { name: 'Country' }).click();
  await page.getByRole('option', { name: 'MYANMAR' }).click();

  const township = page.locator("mat-form-field:has-text('Township') input");
  await township.click();
  await township.fill(data.township);

  await page.waitForTimeout(5000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(5000);

  await page.getByLabel('Address').getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(5000);

  const saveButtons = page.getByRole('button', { name: 'Save' });
  const count = await saveButtons.count();

  let clicked = false;
  for (let i = 0; i < count; i++) {
    if (await saveButtons.nth(i).isVisible()) {
      await saveButtons.nth(i).click();
      clicked = true;
      break;
    }
  }

  if (!clicked) {
    throw new Error('No visible Save button found');
  }

  console.log({ companyBranch, companyName, dicaNo, mobileNo, street });

  await page.getByRole('tab', { name: 'Company Master' }).click();

  await page.getByRole('textbox', { name: 'Search' }).fill(companyName);
  await page.locator('button[mattooltip="Search"]').click();

  const companyCodeCell = page
    .locator('td.mat-column-companyCode span.fixed-width')
    .first();

  await expect(companyCodeCell).toBeVisible({ timeout: 15000 });

  const companyCode = (await companyCodeCell.textContent())?.trim();
  console.log('Generated Company Code:', companyCode);

  if (companyCode) {
    writeResultToExcel(EXCEL_PATH, 'Login Creden', companyName, companyCode);
  }
});