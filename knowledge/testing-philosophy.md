---
type: knowledge-base
purpose: Core testing philosophy and principles
audience: opencode-agent
version: 1.0
---

# Testing Philosophy

## Core Principles

### 1. Tests Should Tell a Story
Every test should read like a user story. Someone who doesn't know the code should understand what's being tested.

**Example:**
```typescript
// ✅ GOOD - Clear story
test('user can increment counter from 0 to 1 by clicking button', async () => {
  await homePage.goto();
  await expect(homePage.counter).toHaveText('count is 0');
  await homePage.clickCounter();
  await expect(homePage.counter).toHaveText('count is 1');
});

// ❌ BAD - Unclear what's being tested
test('test1', async () => {
  await page.click('button');
  expect(await page.textContent('button')).toBe('count is 1');
});
```

### 2. Fail Clearly
When a test fails, it should be immediately obvious:
- **WHAT** failed
- **WHY** it failed  
- **HOW** to fix it

Use descriptive assertions and error messages:
```typescript
// ✅ GOOD
await expect(loginButton).toBeEnabled({ 
  timeout: 5000 
});

// ❌ BAD
await page.waitForTimeout(5000);
expect(await loginButton.isEnabled()).toBe(true);
```

### 3. Independence
Tests should not depend on each other. Each test should be able to run in isolation and in any order.

**Anti-pattern:**
```typescript
// ❌ BAD - Test 2 depends on test 1
test('1. create user', async () => {
  // creates user
});

test('2. login with user', async () => {
  // assumes user from test 1 exists
});
```

**Good pattern:**
```typescript
// ✅ GOOD - Each test is independent
test('user can login with valid credentials', async () => {
  const testUser = await createTestUser();
  await loginPage.login(testUser.email, testUser.password);
  await expect(dashboardPage.header).toBeVisible();
});
```

### 4. Maintainability > Coverage
Better to have 10 maintainable tests than 100 fragile ones.

Focus on:
- Critical user journeys
- Key business flows
- Integration points
- Common error states

Avoid:
- Testing every possible permutation
- Testing implementation details
- Overly complex test setups

### 5. Speed Matters
Fast tests = faster feedback = better developer experience

**Tips:**
- Use parallel execution
- Minimize unnecessary waits
- Share expensive setup via fixtures
- Run critical tests first

## Testing Pyramid for E2E

```
     /\
    /E2E\      ← Few, critical user journeys (our focus)
   /------\
  /Integr.\   ← Key integrations
 /----------\
/   Unit     \ ← Most tests here (not our focus)
```

We focus on the top: Critical user journeys that give confidence the app works end-to-end.

## What to Test (E2E Level)

### ✅ DO TEST:
- **Happy paths** - Most common user flows
- **Critical business flows** - Checkout, signup, payment, etc.
- **Integration points** - APIs, third-party services
- **Error states users see** - Form validation, network errors
- **Cross-browser compatibility** - Chrome, Firefox, Safari
- **Responsive behavior** - Mobile, tablet, desktop

### ❌ DON'T TEST:
- **Individual functions** - That's unit tests
- **Visual styling details** - That's visual regression or manual QA
- **Every possible permutation** - Be pragmatic
- **Things that never change** - Static content, hardcoded text
- **Implementation details** - How it works, not what it does

## Selector Strategy Priority

Always prefer stable, semantic selectors:

1. **data-testid** - Most stable, explicitly for testing
   ```typescript
   page.getByTestId('submit-button')
   ```

2. **Role + Name** - Semantic, accessible
   ```typescript
   page.getByRole('button', { name: 'Submit' })
   ```

3. **Label** - Good for form inputs
   ```typescript
   page.getByLabel('Email address')
   ```

4. **Placeholder** - OK for inputs without labels
   ```typescript
   page.getByPlaceholder('Enter your email')
   ```

5. **Text content** - OK for unique, stable text
   ```typescript
   page.getByText('Welcome back!')
   ```

6. **CSS selectors** - Last resort, very fragile
   ```typescript
   page.locator('.button-primary') // Avoid if possible
   ```

## Page Object Model

Encapsulate page interactions in Page Object classes:

```typescript
// page-objects/login.page.ts
export class LoginPage {
  constructor(private page: Page) {}

  // Locators
  get emailInput() {
    return this.page.getByTestId('email-input');
  }

  get passwordInput() {
    return this.page.getByTestId('password-input');
  }

  get submitButton() {
    return this.page.getByTestId('submit-button');
  }

  // Actions
  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  // Assertions
  async expectToBeOnLoginPage() {
    await expect(this.page).toHaveURL(/.*login/);
  }
}
```

**Benefits:**
- Reusable code
- Easier maintenance
- Tests stay clean and readable
- Changes to UI only require updating one place

## Handling Asynchrony

Always wait for specific conditions, never arbitrary timeouts:

```typescript
// ✅ GOOD - Wait for specific condition
await expect(successMessage).toBeVisible();
await page.waitForResponse(resp => resp.url().includes('/api/users'));

// ❌ BAD - Arbitrary wait
await page.waitForTimeout(3000);
```

## Test Data Management

Keep test data close to tests or in fixtures:

```typescript
// fixtures/test-data.ts
export const validUser = {
  email: 'test@example.com',
  password: 'SecurePass123!',
  name: 'Test User'
};

export const invalidUser = {
  email: 'invalid-email',
  password: '123',
  name: ''
};
```

## Error Handling

Tests should handle expected errors gracefully:

```typescript
test('shows error for invalid email', async () => {
  await loginPage.login('invalid', 'password');
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Invalid email format');
});
```

## Debugging Tips

When a test fails:
1. Look at the error message
2. Check screenshots/videos
3. Use `--headed` mode to see browser
4. Use `--debug` to step through
5. Add `await page.pause()` to stop execution

## Best Practices Summary

- ✅ Use descriptive test names
- ✅ Follow AAA pattern (Arrange, Act, Assert)
- ✅ One logical assertion per test
- ✅ Use Page Object Model
- ✅ Prefer data-testid for selectors
- ✅ Wait for conditions, not timeouts
- ✅ Make tests independent
- ✅ Test user flows, not implementation
- ✅ Keep tests simple and readable
- ✅ Run tests in CI/CD

---

This philosophy guides all test creation by this agent. Every test should embody these principles.
