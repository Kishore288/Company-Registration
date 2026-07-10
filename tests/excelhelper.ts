import * as XLSX from 'xlsx';
import { EXCEL_CELLS, RESULT_COLUMNS } from './testdata';

export interface LoginCredentials {
  url: string;
  userName: string;
  password: string;
  township: string;
}

/**
 * Reads login credentials and static config values from the given sheet.
 * Throws a descriptive error if a required cell is empty, so failures
 * surface immediately instead of silently sending blank form fields.
 */
export function loadCredentials(filePath: string, sheetName: string): LoginCredentials {
  const workbook: XLSX.WorkBook = XLSX.readFile(filePath);
  const sheet: XLSX.WorkSheet | undefined = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${filePath}`);
  }

  const readCell = (cellAddress: string, fieldName: string): string => {
    const cell: XLSX.CellObject | undefined = sheet[cellAddress];
    const value: string = cell && cell.v !== undefined ? String(cell.v).trim() : '';

    if (!value) {
      throw new Error(
        `Excel cell ${cellAddress} (${fieldName}) is empty. Please populate it before running the test.`
      );
    }
    return value;
  };

  return {
    url: readCell(EXCEL_CELLS.url, 'URL'),
    userName: readCell(EXCEL_CELLS.userName, 'Username'),
    password: readCell(EXCEL_CELLS.password, 'Password'),
    township: readCell(EXCEL_CELLS.township, 'Township'),
  };
}

/**
 * Appends a Company Name / Company Code result pair to the next empty
 * row (starting at RESULT_COLUMNS.startRow), so repeated runs stack
 * downward instead of overwriting previous results.
 */
export function appendRunResult(
  filePath: string,
  sheetName: string,
  companyName: string,
  companyCode: string
): void {
  const workbook: XLSX.WorkBook = XLSX.readFile(filePath);
  const sheet: XLSX.WorkSheet | undefined = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${filePath}`);
  }

  const nameCol: string = RESULT_COLUMNS.companyName;
  const codeCol: string = RESULT_COLUMNS.companyCode;

  let row: number = RESULT_COLUMNS.startRow;
  let nameCellAddress: string = `${nameCol}${row}`;

  const isCellFilled = (address: string): boolean => {
    const cell: XLSX.CellObject | undefined = sheet[address];
    return cell !== undefined && cell.v !== undefined && cell.v !== '';
  };

  while (isCellFilled(nameCellAddress)) {
    row++;
    nameCellAddress = `${nameCol}${row}`;
  }

  const codeCellAddress: string = `${codeCol}${row}`;

  sheet[nameCellAddress] = { t: 's', v: companyName } as XLSX.CellObject;
  sheet[codeCellAddress] = { t: 's', v: companyCode } as XLSX.CellObject;

  // Extend the sheet's used range so the new cells are recognized
  const range: XLSX.Range = XLSX.utils.decode_range(sheet['!ref'] || 'A1:A1');
  const rowIndex: number = row - 1; // 0-based
  const codeColIndex: number = XLSX.utils.decode_col(codeCol);

  if (rowIndex > range.e.r) range.e.r = rowIndex;
  if (codeColIndex > range.e.c) range.e.c = codeColIndex;
  sheet['!ref'] = XLSX.utils.encode_range(range);

  XLSX.writeFile(workbook, filePath);

  console.log(`[Excel] Row ${row}: Company Name = "${companyName}", Company Code = "${companyCode}"`);
}