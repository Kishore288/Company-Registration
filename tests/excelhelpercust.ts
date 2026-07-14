import * as XLSX from 'xlsx';

// ─────────────────────────────────────────────────────────────
// Append customer registration result to the Excel sheet.
// Finds the next empty row (starting from a base row) and writes
// Reference No., Customer Name, and Identification Number.
// Each run appends to the NEXT row instead of overwriting.
// ─────────────────────────────────────────────────────────────
export function appendCustomerRunResult(
  excelPath: string,
  sheetName: string,
  referenceNo: string,
  customerName: string,
  identificationNumber: string
) {
  const workbook = XLSX.readFile(excelPath);
  const sheet = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${excelPath}`);
  }

  const REF_NO_COL = 'K';
  const CUSTOMER_NAME_COL = 'L';
  const IDEN_NO_COL = 'M';
  const START_ROW = 3;

  let targetRow = START_ROW;
  while (sheet[`${REF_NO_COL}${targetRow}`] && sheet[`${REF_NO_COL}${targetRow}`].v) {
    targetRow++;
  }

  const setCell = (cellRef: string, value: string) => {
    sheet[cellRef] = { t: 's', v: value };
  };

  setCell(`${REF_NO_COL}${targetRow}`, referenceNo);
  setCell(`${CUSTOMER_NAME_COL}${targetRow}`, customerName);
  setCell(`${IDEN_NO_COL}${targetRow}`, identificationNumber);

  const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
  range.e.r = Math.max(range.e.r, targetRow - 1);
  range.e.c = Math.max(range.e.c, XLSX.utils.decode_col(IDEN_NO_COL));
  sheet['!ref'] = XLSX.utils.encode_range(range);

  // Retry the write in case the file is briefly locked (e.g. open in Excel, OneDrive sync)
  const maxAttempts = 5;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      XLSX.writeFile(workbook, excelPath);
      console.log(`Written to Excel row ${targetRow}: ${referenceNo}, ${customerName}, ${identificationNumber}`);
      return;
    } catch (err) {
      lastError = err;
      console.log(`Excel write attempt ${attempt} failed (file may be open/locked). Retrying in 3s...`);
      const waitUntil = Date.now() + 3000;
      while (Date.now() < waitUntil) {
        /* busy-wait synchronously since this is a sync function */
      }
    }
  }

  throw new Error(
    `Failed to write to Excel after ${maxAttempts} attempts. The file may still be open — please close "${excelPath}" and re-run. Last error: ${(lastError as Error).message}`
  );
}