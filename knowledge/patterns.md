---
type: knowledge-base
purpose: Patterns, antipatterns, and best practices
audience: opencode-agent
version: 1.0
---

# Patterns & Antipatterns

## ✅ Good Patterns

### Pattern 1: Page Object Model

Encapsulate all page interactions in a Page Object class.

```typescript
// page-objects/home.page.ts
import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly counterButton: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.counterButton = page.getByTestId('counter-button');
    this.logo = page.getByTestId('logo');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickCounter() {
    await this.counterButton.click();
  }

  async getCounterValue(): Promise<string> {
    const text = await this.counterButton.textContent();
    return text || '';
  }
}

// tests/counter.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home.page';

test('counter increments', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.clickCounter();
  await expect(homePage.counterButton).toHaveText('count is 1');
});
```

**Why it's good:**
- Separation of concerns
- Reusability
- Easy maintenance
- Readable tests

### Pattern 2: Descriptive Test Names

Test names should describe the behavior being tested.

```typescript
// ✅ GOOD - Clear and descriptive
test('should increment counter from 0 to 1 when button clicked once', async () => {
  // ...
});

test('should display error message when email is invalid', async () => {
  // ...
});

test('should navigate to product details when product card is clicked', async () => {
  // ...
});

// ❌ BAD - Vague or meaningless
test('counter works', async () => {
  // ...
});

test('test1', async () => {
  // ...
});

test('click button', async () => {
  // ...
});
```

### Pattern 3: Arrange-Act-Assert (AAA)

Structure tests in three clear phases.

```typescript
test('user can login with valid credentials', async ({ page }) => {
  // ARRANGE - Set up the test
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  const testUser = { email: 'test@example.com', password: 'pass123' };

  // ACT - Perform the action
  await loginPage.login(testUser.email, testUser.password);

  // ASSERT - Verify the result
  await expect(page).toHaveURL('/dashboard');
  await expect(page.getByText('Welcome back')).toBeVisible();
});
```

### Pattern 4: Explicit Waits

Wait for specific conditions, not arbitrary timeouts.

```typescript
// ✅ GOOD - Wait for specific condition
await expect(successMessage).toBeVisible();
await page.waitForResponse(resp => resp.url().includes('/api/data'));
await expect(loadingSpinner).not.toBeVisible();

// ❌ BAD - Arbitrary timeout
await page.waitForTimeout(3000); // What are we waiting for?
```

### Pattern 5: Data-Driven Tests

Test multiple scenarios with the same test structure.

```typescript
const testCases = [
  { input: 1, expected: 'count is 1' },
  { input: 5, expected: 'count is 5' },
  { input: 10, expected: 'count is 10' },
];

testCases.forEach(({ input, expected }) => {
  test(`counter shows ${expected} after ${input} clicks`, async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    
    for (let i = 0; i < input; i++) {
      await homePage.clickCounter();
    }
    
    await expect(homePage.counterButton).toHaveText(expected);
  });
});
```

### Pattern 6: Custom Fixtures

Share common setup across tests.

```typescript
// fixtures/test-base.ts
import { test as base } from '@playwright/test';
import { HomePage } from '../page-objects/home.page';

export const test = base.extend<{ homePage: HomePage }>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await use(homePage);
  },
});

// tests/counter.spec.ts
import { test } from '../fixtures/test-base';
import { expect } from '@playwright/test';

test('counter starts at 0', async ({ homePage }) => {
  await expect(homePage.counterButton).toHaveText('count is 0');
});
```

### Pattern 7: Test Organization by Feature

Group tests by feature/domain, not by type.

```
tests/
├── auth/
│   ├── login.spec.ts
│   ├── signup.spec.ts
│   └── logout.spec.ts
├── checkout/
│   ├── cart.spec.ts
│   └── payment.spec.ts
└── navigation/
    └── main-nav.spec.ts
```

## ❌ Antipatterns to Avoid

### Antipattern 1: Selectors in Tests

Don't put selector logic directly in tests.

```typescript
// ❌ BAD - Selectors exposed in test
test('click button', async ({ page }) => {
  await page.click('.btn-primary > span.text');
  const text = await page.locator('div.counter > span').textContent();
  expect(text).toBe('1');
});

// ✅ GOOD - Selectors encapsulated in Page Object
test('counter increments', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.clickCounter();
  await expect(homePage.counterButton).toHaveText('count is 1');
});
```

### Antipattern 2: Assertion Soup

Too many assertions make tests hard to debug.

```typescript
// ❌ BAD - Too many unrelated assertions
test('everything works', async ({ page }) => {
  await expect(element1).toBeVisible();
  await expect(element2).toBeVisible();
  await expect(element3).toHaveText('foo');
  await expect(element4).toHaveAttribute('href', '/bar');
  await expect(element5).toBeEnabled();
  // ... 20 more assertions
  // Which one failed? What was being tested?
});

// ✅ GOOD - One concept per test
test('navigation menu is visible', async ({ page }) => {
  await expect(navMenu).toBeVisible();
});

test('user info displays correctly', async ({ page }) => {
  await expect(userName).toHaveText('John Doe');
  await expect(userEmail).toHaveText('john@example.com');
});
```

### Antipattern 3: Test Interdependence

Tests should never depend on each other.

```typescript
// ❌ BAD - Test 2 depends on test 1
let userId: string;

test('1. create user', async () => {
  userId = await createUser();
});

test('2. login with user', async () => {
  await loginPage.login(userId); // Fails if test 1 didn't run
});

// ✅ GOOD - Each test is independent
test('user can login', async () => {
  const testUser = await createTestUser(); // Create in this test
  await loginPage.login(testUser.email, testUser.password);
  await expect(dashboardPage.header).toBeVisible();
});
```

### Antipattern 4: Magic Numbers

Avoid unexplained numbers in tests.

```typescript
// ❌ BAD - What does 5 mean?
test('test', async ({ page }) => {
  for (let i = 0; i < 5; i++) {
    await homePage.clickCounter();
  }
  await expect(result).toBe(5);
});

// ✅ GOOD - Clear intent
test('counter increments correctly after multiple clicks', async ({ page }) => {
  const numberOfClicks = 5;
  for (let i = 0; i < numberOfClicks; i++) {
    await homePage.clickCounter();
  }
  await expect(homePage.counterButton).toHaveText(`count is ${numberOfClicks}`);
});
```

### Antipattern 5: Over-mocking

Don't mock what you're trying to test.

```typescript
// ❌ BAD - Mocking defeats the purpose of E2E
test('API call works', async ({ page }) => {
  await page.route('**/api/users', route => {
    route.fulfill({ json: { name: 'Mocked User' } });
  });
  // This doesn't test the real API integration!
});

// ✅ GOOD - Test the real integration
test('loads user data from API', async ({ page }) => {
  await homePage.goto();
  await expect(page.getByText('Real User Name')).toBeVisible();
  // Tests the actual API call and response handling
});
```

### Antipattern 6: Fragile Selectors

Avoid selectors that break easily.

```typescript
// ❌ BAD - Fragile selectors
await page.click('.css-1234567'); // Auto-generated class
await page.click('div > div > button:nth-child(3)'); // Position-based
await page.click('button:has-text("Click")'); // Text might change

// ✅ GOOD - Stable selectors
await page.getByTestId('submit-button');
await page.getByRole('button', { name: 'Submit' });
await page.getByLabel('Email address');
```

### Antipattern 7: Not Using beforeEach

Repeating setup in every test.

```typescript
// ❌ BAD - Repeated setup
test('test 1', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  // test...
});

test('test 2', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  // test...
});

// ✅ GOOD - Shared setup
test.describe('Counter Feature', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('test 1', async () => {
    // test...
  });

  test('test 2', async () => {
    // test...
  });
});
```

## Selector Strategy

### Priority Order

1. **data-testid** (Recommended)
   ```typescript
   page.getByTestId('submit-button')
   ```

2. **Role-based** (Good for accessibility)
   ```typescript
   page.getByRole('button', { name: 'Submit' })
   ```

3. **Label** (Forms)
   ```typescript
   page.getByLabel('Email')
   ```

4. **Placeholder**
   ```typescript
   page.getByPlaceholder('Enter email')
   ```

5. **Text** (Stable text only)
   ```typescript
   page.getByText('Welcome')
   ```

6. **CSS** (Last resort)
   ```typescript
   page.locator('.specific-class')
   ```

### When to Use Each

- **data-testid**: When you control the markup and want stable, explicit test hooks
- **Role**: For semantic HTML and accessibility compliance
- **Label**: For form inputs
- **Text**: For unique, unchanging text content
- **CSS**: Only when nothing else works (refactor if possible)

## Test Naming Conventions

```typescript
// Feature description + action + expected result
test('should [action] when [condition]', ...)
test('should display [element] when [action]', ...)
test('should navigate to [page] when [action]', ...)

// Examples
test('should increment counter when button is clicked', ...)
test('should display error when email is invalid', ...)
test('should navigate to dashboard when login succeeds', ...)
```

## File Organization

```
tests/
├── feature-name/
│   ├── happy-path.spec.ts       // Main user flow
│   ├── edge-cases.spec.ts       // Edge cases
│   └── error-handling.spec.ts   // Error states
```

Or by test type:
```
tests/
├── feature-name.spec.ts         // All tests for feature
```

Choose one and be consistent.

---

Following these patterns ensures maintainable, reliable, and readable tests.
