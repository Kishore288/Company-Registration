import { MYANMAR_CITIES, COMPANY_NAME_BASES, FIELD_LIMITS } from './testdata';

/**
 * Picks a random Myanmar city for the "Company Branch" field.
 */
export function getRandomCity(): string {
  const index = Math.floor(Math.random() * MYANMAR_CITIES.length);
  return MYANMAR_CITIES[index];
}

/**
 * Builds a realistic, unique company name by combining a random base
 * name with a short timestamp-derived suffix (guarantees uniqueness
 * across test runs without producing gibberish text).
 */
export function generateCompanyName(): string {
  const base = COMPANY_NAME_BASES[Math.floor(Math.random() * COMPANY_NAME_BASES.length)];
  const uniqueSuffix = Date.now().toString().slice(-5);
  return `${base} ${uniqueSuffix}`.slice(0, FIELD_LIMITS.companyName);
}

/**
 * Generates a unique alphanumeric string with a given prefix, capped
 * at maxLength characters. Used for fields like Street.
 */
export function generateUniqueText(prefix: string, maxLength = 10): string {
  const timestampToken = Date.now().toString(36).toUpperCase();
  const sanitized = `${prefix}${timestampToken}`.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return sanitized.slice(0, maxLength);
}

/**
 * Generates a unique numeric-only string, capped at maxLength digits.
 * Used for fields like DICA No. and Mobile No.
 */
export function generateUniqueNumber(maxLength = 10): string {
  return Date.now().toString().slice(-maxLength);
}

/** Bundles all generated values needed for one company registration run. */
export interface CompanyTestData {
  companyBranch: string;
  companyName: string;
  dicaNo: string;
  mobileNo: string;
  street: string;
}

export function buildCompanyTestData(): CompanyTestData {
  return {
    companyBranch: getRandomCity(),
    companyName: generateCompanyName(),
    dicaNo: generateUniqueNumber(FIELD_LIMITS.dicaNo),
    mobileNo: generateUniqueNumber(FIELD_LIMITS.mobileNo),
    street: generateUniqueText('ST', FIELD_LIMITS.street),
  };
}