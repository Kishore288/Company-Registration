/**
 * Central configuration and static test data.
 * Keeping these values here (instead of inline in tests) makes them
 * easy to update without touching test logic.
 */

export const CONFIG = {
  EXCEL_PATH: String.raw`\\10.100.1.27\kurnia\QE\Kishore S\Playwright_KBZ\Login URL.xlsx`,
  SHEET_NAME: 'Login Creden',
  TEST_TIMEOUT_MS: 120_000,
};

/** Cell addresses for credentials/config read from the Excel sheet */
export const EXCEL_CELLS = {
  url: 'E3',
  userName: 'E4',
  password: 'E5',
  township: 'E14',
} as const;

/** Column where run results (Company Name / Company Code) are appended */
export const RESULT_COLUMNS = {
  companyName: 'H',
  companyCode: 'I',
  startRow: 3,
};

/** Myanmar cities used to randomize the "Company Branch" field */
export const MYANMAR_CITIES = [
  'Yangon', 'Mandalay', 'Naypyidaw', 'Bago', 'Mawlamyine',
  'Taunggyi', 'Pathein', 'Monywa', 'Meiktila', 'Myitkyina',
  'Pyay', 'Sittwe', 'Loikaw', 'Hpa-An', 'Dawei',
  'Myeik', 'Magway', 'Bhamo', 'Lashio', 'Kalaw',
] as const;

/** Base names used to build realistic-looking, unique "Company Name" values */
export const COMPANY_NAME_BASES = [
  'Company', 'Tata Company', 'Aditya Birla Group', 'KGISL',
  'Global Traders', 'Silver Star', 'Golden Dragon', 'Diamond Enterprises',
  'Sunrise Ventures', 'Blue Ocean Group', 'Everest Holdings', 'Royal Emerald',
] as const;

/** Field length limits, matched to each input's maxlength attribute in the DOM */
export const FIELD_LIMITS = {
  companyName: 30,
  companyBranch: 30,
  dicaNo: 10,
  mobileNo: 10,
  street: 10,
};