import { Page, Locator } from '@playwright/test';

/**
 * Template for Page Object classes
 * 
 * Copy this template when creating new Page Objects.
 * Replace {PageName} and {page-url} with actual values.
 */

export class {PageName}Page {
  // The page instance
  readonly page: Page;

  // Locators for all interactive elements on the page
  // Use descriptive names that match the purpose, not implementation
  readonly exampleButton: Locator;
  readonly exampleInput: Locator;
  readonly exampleLink: Locator;

  /**
   * Constructor - initialize locators here
   * @param page - Playwright Page instance
   */
  constructor(page: Page) {
    this.page = page;
    
    // Define locators using the selector strategy
    // Prefer data-testid > role > label > text > CSS
    this.exampleButton = page.getByTestId('example-button');
    this.exampleInput = page.getByLabel('Example Input');
    this.exampleLink = page.getByRole('link', { name: 'Example Link' });
  }

  /**
   * Navigate to this page
   */
  async goto() {
    await this.page.goto('/{page-url}');
    // Optional: wait for key element to ensure page loaded
    await this.exampleButton.waitFor({ state: 'visible' });
  }

  /**
   * Action methods - encapsulate user interactions
   * Name methods after the user action, not the implementation
   */
  
  async clickExampleButton() {
    await this.exampleButton.click();
  }

  async fillExampleInput(text: string) {
    await this.exampleInput.fill(text);
  }

  async submitForm() {
    await this.exampleButton.click();
    // Optional: wait for response or next page
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Getter methods - retrieve information from the page
   * Return the data, don't assert in Page Objects
   */
  
  async getExampleText(): Promise<string> {
    const text = await this.exampleButton.textContent();
    return text || '';
  }

  async isExampleButtonEnabled(): Promise<boolean> {
    return await this.exampleButton.isEnabled();
  }

  /**
   * Helper methods - complex interactions
   */
  
  async fillAndSubmitForm(inputText: string) {
    await this.fillExampleInput(inputText);
    await this.submitForm();
  }

  /**
   * Expectation helpers (optional) - common assertions
   * Use sparingly, prefer assertions in tests
   */
  
  async expectToBeOn{PageName}Page() {
    await this.page.waitForURL('/{page-url}');
  }
}

/**
 * Usage in tests:
 * 
 * import { test, expect } from '@playwright/test';
 * import { {PageName}Page } from '../page-objects/{page-name}.page';
 * 
 * test('example test', async ({ page }) => {
 *   const {pageName}Page = new {PageName}Page(page);
 *   await {pageName}Page.goto();
 *   await {pageName}Page.clickExampleButton();
 *   await expect({pageName}Page.exampleButton).toHaveText('Expected Text');
 * });
 */
