import { Page, Locator } from '@playwright/test';
import * as path from 'path';

// ─────────────────────────────────────────────────────────────
// Screenshot folder configuration
// ─────────────────────────────────────────────────────────────

export const PASS_SCREENSHOT_DIR =
  '\\\\10.100.1.27\\kurnia\\QE\\Kishore S\\Playwright_KBZ\\Pass Screenshot';
export const FAIL_SCREENSHOT_DIR =
  '\\\\10.100.1.27\\kurnia\\QE\\Kishore S\\Playwright_KBZ\\Failed Screenshot';

function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

function sanitize(label: string): string {
  return label.replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, '_');
}

/** Saves a screenshot into the Pass Screenshot folder. */
export async function savePassScreenshot(page: Page, label: string): Promise<void> {
  const fileName = `${sanitize(label)}_${timestamp()}.png`;
  const filePath = path.join(PASS_SCREENSHOT_DIR, fileName);
  try {
    await page.screenshot({ path: filePath, fullPage: true });
    console.log(`✅ Pass screenshot saved: ${filePath}`);
  } catch (err) {
    console.error(`Could not save pass screenshot to ${filePath}:`, err);
  }
}

/**
 * Saves a screenshot into the Failed Screenshot folder. If a locator for the
 * failing field/element is supplied, it is highlighted (red outline + glow)
 * and scrolled into view before the screenshot is taken, so the exact
 * failure point is visible in the image.
 */
export async function saveFailScreenshot(
  page: Page,
  label: string,
  locator?: Locator
): Promise<void> {
  const fileName = `${sanitize(label)}_${timestamp()}.png`;
  const filePath = path.join(FAIL_SCREENSHOT_DIR, fileName);

  if (locator) {
    try {
      await locator.evaluate((el) => {
        const element = el as HTMLElement;
        element.style.outline = '4px solid red';
        element.style.boxShadow = '0 0 12px 4px rgba(255,0,0,0.8)';
        element.scrollIntoView({ block: 'center', inline: 'nearest' });
      });
    } catch {
      // Element may not exist / may not be attached — skip highlighting,
      // still capture whatever the page looks like.
    }
  }

  try {
    await page.screenshot({ path: filePath, fullPage: true });
    console.log(`❌ Fail screenshot saved: ${filePath}`);
  } catch (err) {
    console.error(`Could not save fail screenshot to ${filePath}:`, err);
  }
}

/**
 * Fills a text/textbox-like locator. On failure, highlights that exact
 * locator in the fail screenshot before re-throwing the original error.
 */
export async function fillField(
  page: Page,
  locator: Locator,
  value: string,
  fieldLabel: string
): Promise<void> {
  try {
    await locator.fill(value);
  } catch (err) {
    await saveFailScreenshot(page, `fill_${fieldLabel}`, locator);
    throw new Error(`Failed to fill field "${fieldLabel}": ${(err as Error).message}`);
  }
}

/**
 * Clicks a locator. On failure, highlights that exact locator in the fail
 * screenshot before re-throwing the original error.
 */
export async function clickField(
  page: Page,
  locator: Locator,
  fieldLabel: string
): Promise<void> {
  try {
    await locator.click();
  } catch (err) {
    await saveFailScreenshot(page, `click_${fieldLabel}`, locator);
    throw new Error(`Failed to click "${fieldLabel}": ${(err as Error).message}`);
  }
}