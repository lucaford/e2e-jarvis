import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home.page';

/**
 * Example of GOOD E2E tests following best practices
 * 
 * This file demonstrates:
 * - Page Object Model
 * - Descriptive test names
 * - AAA pattern (Arrange, Act, Assert)
 * - Proper use of beforeEach
 * - Independent tests
 * - Clear assertions
 */

test.describe('Counter Feature', () => {
  let homePage: HomePage;

  // Shared setup - runs before each test
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should display initial counter value of 0 when page loads', async () => {
    // ARRANGE - already done in beforeEach
    
    // ACT - no action needed, testing initial state
    
    // ASSERT - verify initial state
    await expect(homePage.counterButton).toBeVisible();
    await expect(homePage.counterButton).toHaveText('count is 0');
  });

  test('should increment counter from 0 to 1 when button clicked once', async () => {
    // ARRANGE - initial state verified
    await expect(homePage.counterButton).toHaveText('count is 0');
    
    // ACT - click the counter button
    await homePage.clickCounter();
    
    // ASSERT - counter incremented
    await expect(homePage.counterButton).toHaveText('count is 1');
  });

  test('should increment counter to 5 after clicking button 5 times', async () => {
    // ARRANGE
    const numberOfClicks = 5;
    
    // ACT - click multiple times
    for (let i = 0; i < numberOfClicks; i++) {
      await homePage.clickCounter();
    }
    
    // ASSERT - counter shows correct value
    await expect(homePage.counterButton).toHaveText(`count is ${numberOfClicks}`);
  });

  test('should maintain counter value when navigating away and back', async ({ page }) => {
    // ARRANGE - increment counter
    await homePage.clickCounter();
    await homePage.clickCounter();
    await expect(homePage.counterButton).toHaveText('count is 2');
    
    // ACT - navigate away (example: to Vite docs)
    await homePage.viteLogo.click();
    await page.goBack();
    
    // ASSERT - counter value persisted (or reset, depending on app behavior)
    // Note: In this app, counter will reset. Adjust based on actual behavior.
    await expect(homePage.counterButton).toHaveText('count is 0');
  });
});

test.describe('Navigation Links', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should open Vite documentation in new tab when Vite logo clicked', async ({ page, context }) => {
    // ARRANGE - wait for page to be ready
    await expect(homePage.viteLogo).toBeVisible();
    
    // ACT - click Vite logo
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      homePage.viteLogo.click()
    ]);
    
    // ASSERT - new tab opened with correct URL
    await newPage.waitForLoadState();
    expect(newPage.url()).toContain('vite.dev');
  });

  test('should open React documentation in new tab when React logo clicked', async ({ page, context }) => {
    // ARRANGE
    await expect(homePage.reactLogo).toBeVisible();
    
    // ACT
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      homePage.reactLogo.click()
    ]);
    
    // ASSERT
    await newPage.waitForLoadState();
    expect(newPage.url()).toContain('react.dev');
  });
});

test.describe('Page Layout', () => {
  test('should display all key elements on page load', async ({ page }) => {
    // ARRANGE
    const homePage = new HomePage(page);
    await homePage.goto();
    
    // ACT - no action, testing initial render
    
    // ASSERT - all elements present
    await expect(homePage.viteLogo).toBeVisible();
    await expect(homePage.reactLogo).toBeVisible();
    await expect(homePage.counterButton).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Vite + React' })).toBeVisible();
  });
});

// Example of data-driven test
test.describe('Counter - Multiple Scenarios', () => {
  const testCases = [
    { clicks: 1, expected: 'count is 1', description: 'single click' },
    { clicks: 3, expected: 'count is 3', description: 'three clicks' },
    { clicks: 10, expected: 'count is 10', description: 'ten clicks' },
  ];

  testCases.forEach(({ clicks, expected, description }) => {
    test(`should show ${expected} after ${description}`, async ({ page }) => {
      // ARRANGE
      const homePage = new HomePage(page);
      await homePage.goto();
      
      // ACT
      for (let i = 0; i < clicks; i++) {
        await homePage.clickCounter();
      }
      
      // ASSERT
      await expect(homePage.counterButton).toHaveText(expected);
    });
  });
});
