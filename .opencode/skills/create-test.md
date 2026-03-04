---
skill: create-test
version: 1.0
triggers:
  - "crea tests e2e para*"
  - "genera tests para*"
  - "analiza y crea tests para*"
  - "implementa tests e2e para*"
  - "escribe tests para*"
input_required: test-spec markdown file
requires_context: true
---

# Skill: Create E2E Test from Specification

## Purpose
Generate comprehensive Playwright E2E tests based on a markdown test specification provided by the developer.

This is the primary skill for test creation. It reads a test spec, understands the requirements, asks clarifying questions, and generates complete, maintainable tests.

## Prerequisites
- Bootstrap must have run (`.context/` must exist)
- Test specification file must exist in `test-specs/`
- Target app components must be accessible

## Input Format

The agent accepts TWO types of input:

### Option A: Detailed Spec (v1.0 - Legacy)
A markdown file with pre-written test cases:
- Feature context
- User story and journey
- **Test cases already written** (Given/When/Then)
- Components involved
- See `test-specs/_template.md`

### Option B: Context-Only Spec (v2.0 - Autonomous) ⭐️ RECOMMENDED
A markdown file with just context, the agent proposes test cases:
- Feature description and context
- User journey
- **Acceptance criteria** (what must work)
- Components involved
- **Agent analyzes and PROPOSES all test cases**
- See `test-specs/_template-v2.md`

**The agent prefers Option B** - you provide context, the agent figures out what and how to test.

---

## Execution Flow

### Phase 1: Parse & Understand (READ-ONLY)

**Goal:** Fully understand what needs to be tested

#### Step 1.1: Read Test Specification

1. User provides test spec path or feature name
   - If path: Use that file
   - If feature name: Look for `test-specs/{feature-name}.md`

2. **Detect spec format:**
   - Has detailed test cases (TC-001, etc.)? → **v1.0 format (use as-is)**
   - Only has context + acceptance criteria? → **v2.0 format (agent proposes tests)**

3. Parse the markdown file and extract:
   ```markdown
   ---
   feature: Counter Feature
   app-path: ../my-app
   priority: high
   author: Developer Name
   date: 2026-03-04
   ---
   
   # Feature: Counter
   
   ## User Story
   As a user...
   
   ## User Journey
   1. Step one
   2. Step two
   
   ## Test Cases
   ### TC-001: Description
   **Given:** ...
   **When:** ...
   **Then:** ...
   
   ## Components Involved
   - src/App.jsx
   
   ## Edge Cases
   - Case 1
   - Case 2
   
   ## Dependencies
   - APIs, auth, etc.
   
   ## Acceptance Criteria
   - [ ] Criterion 1
   - [ ] Criterion 2
   ```

3. Extract and store:
   - Feature name
   - All test cases (TC-XXX)
   - Components paths
   - User journey steps
   - Edge cases
   - Dependencies
   - Acceptance criteria

#### Step 1.2: Consult Context

1. Read `.context/app-structure.json`:
   - Verify framework
   - Check project structure
   - Note patterns

2. Read `.context/components-map.json`:
   - Find the components mentioned in spec
   - Check if they've been analyzed
   - Note existing test IDs

3. Read `.context/learned-patterns.md`:
   - Review what has worked before
   - Check for similar tests
   - Note preferred approaches

4. Read `.context/test-history.json`:
   - Check if tests exist for this feature
   - Review past test performance
   - Learn from previous issues

#### Step 1.3: Analyze Components

For each component mentioned in the spec:

1. **Read the component file**
2. **Identify:**
   - All interactive elements (buttons, inputs, links, forms)
   - State management (if any)
   - Event handlers
   - Conditional rendering
   - Dynamic content
   - Existing data-testid attributes

3. **Map elements to test cases:**
   - Which elements are needed for each test case?
   - Which elements already have test IDs?
   - Which need test IDs added?

**Example Analysis:**
```jsx
// src/App.jsx
<button onClick={() => setCount(count + 1)}>
  count is {count}
</button>
```

**Extract:**
- Element: `button`
- Purpose: Increment counter
- Has test ID: No
- Text content: Dynamic (`count is {count}`)
- Needs test ID: Yes → Suggest `counter-button`

#### Step 1.4: Check Existing Tests

1. Look in `tests/` for existing test files
2. Check if Page Object exists in `page-objects/`
3. Determine:
   - Creating new test file
   - Adding to existing test file
   - Creating new Page Object
   - Updating existing Page Object

**Output of Phase 1:**
- Clear understanding of what to test
- List of components and elements involved
- List of test IDs needed (new vs existing)
- Test file strategy (new vs update)
- Page Object strategy (new vs update)
- **Spec format detected:** v1.0 (has tests) or v2.0 (needs test proposal)

---

### Phase 1.5: Propose Test Cases (v2.0 Specs Only)

**Goal:** Agent acts as testing expert and proposes comprehensive test cases

**This phase only runs if spec is v2.0 format (context-only, no pre-written test cases)**

#### Step 1.5.1: Analyze All Interactive Elements

For each component in the spec:

1. **Identify ALL interactive elements:**
   ```
   Component: Login.jsx
   
   Interactive Elements Found:
   - Input field (email)
   - Input field (password) 
   - Button (submit/login)
   - Link (forgot password)
   - Checkbox (remember me)
   ```

2. **Identify states and behaviors:**
   ```
   States Detected:
   - Initial/empty form
   - Filling in progress
   - Submitting (loading)
   - Success (redirect)
   - Error (invalid credentials)
   - Validation errors (format)
   ```

3. **Identify user flows:**
   ```
   Possible Flows:
   1. Happy path: Valid login
   2. Error path: Invalid credentials
   3. Error path: Empty fields
   4. Error path: Invalid email format
   5. Edge case: Very long input
   6. Edge case: Special characters
   7. UX: Loading state during submit
   8. UX: Remember me persistence
   ```

#### Step 1.5.2: Generate Test Case Proposals

Based on analysis, generate comprehensive test cases:

**Test Case Structure:**
```markdown
### Proposed Test Cases for [Feature]

#### Happy Path Tests
1. **TC-001: Successful Login**
   - Given: Valid credentials
   - When: User submits form
   - Then: Redirected to dashboard
   - Priority: HIGH

2. **TC-002: Remember Me Functionality**
   - Given: Valid credentials + remember me checked
   - When: User submits and returns later
   - Then: User remains logged in
   - Priority: MEDIUM

#### Error Handling Tests
3. **TC-003: Invalid Credentials**
   - Given: Invalid email/password
   - When: User submits form
   - Then: Error message displayed
   - Priority: HIGH

4. **TC-004: Empty Field Validation**
   - Given: Empty email or password
   - When: User tries to submit
   - Then: Validation errors shown
   - Priority: HIGH

5. **TC-005: Invalid Email Format**
   - Given: Malformed email
   - When: User submits
   - Then: Email validation error
   - Priority: MEDIUM

#### Edge Cases
6. **TC-006: Very Long Password**
   - Given: 500 character password
   - When: User submits
   - Then: Handled gracefully
   - Priority: LOW

7. **TC-007: Special Characters**
   - Given: Password with special chars
   - When: User submits
   - Then: Accepted correctly
   - Priority: MEDIUM

#### UX/Interaction Tests
8. **TC-008: Loading State**
   - Given: User submits form
   - When: Waiting for API response
   - Then: Button disabled, spinner shown
   - Priority: MEDIUM

9. **TC-009: Password Visibility Toggle**
   - Given: Password field filled
   - When: User clicks show/hide
   - Then: Password visibility toggles
   - Priority: LOW

#### Accessibility Tests
10. **TC-010: Keyboard Navigation**
    - Given: User on login page
    - When: User navigates with Tab/Enter
    - Then: All elements accessible
    - Priority: MEDIUM
```

**Agent's Test Proposal Logic:**
- **Always include:** Happy path (1-2 tests)
- **Always include:** Error scenarios for each input (2-4 tests)
- **Always include:** Edge cases for boundaries (1-3 tests)
- **Consider:** UX behaviors (loading, disabled states) (1-2 tests)
- **Consider:** Accessibility if applicable (0-2 tests)

#### Step 1.5.3: Present Proposals to User

```
📋 Test Case Proposal for Login Feature

I analyzed the components and found:
- 2 input fields (email, password)
- 1 submit button
- 1 "forgot password" link
- 1 "remember me" checkbox

Based on acceptance criteria and component analysis, I propose these test cases:

🟢 HAPPY PATH (2 tests)
  ✓ TC-001: Successful login with valid credentials
  ✓ TC-002: Remember me keeps user logged in

🔴 ERROR SCENARIOS (3 tests)
  ✓ TC-003: Invalid credentials show error
  ✓ TC-004: Empty fields show validation
  ✓ TC-005: Invalid email format rejected

⚠️  EDGE CASES (2 tests)
  ✓ TC-006: Very long password handled
  ✓ TC-007: Special characters in password

🎨 UX/INTERACTION (2 tests)
  ✓ TC-008: Loading state during submission
  ✓ TC-009: Password visibility toggle

♿ ACCESSIBILITY (1 test)
  ✓ TC-010: Keyboard navigation works

Total: 10 test cases proposed

Options:
1. ✅ Proceed with all proposed tests (recommended)
2. ✏️  Let me customize which tests to include
3. 📝 Show me detailed test case descriptions before proceeding
4. ➕ Suggest additional tests you want
```

**User can respond:**
- "Proceed" → Generate all tests
- "Skip TC-006, TC-007, TC-009" → Generate without those
- "Add test for network timeout" → Agent adds it
- "Show me TC-003 details" → Agent explains in detail

#### Step 1.5.4: Finalize Test Cases

After user approval:
- Store final list of test cases
- Mark priority for each
- Proceed to Phase 2 (Planning)

**Output of Phase 1.5:**
- ✅ Complete list of test cases to implement
- ✅ Priority assigned to each
- ✅ User-approved scope
- ✅ Ready for test generation

---

### Phase 2: Plan & Ask (INTERACTIVE)

**Goal:** Clarify scope and get user confirmation before making changes

#### Question 1: Selector Strategy

If components need data-testid attributes:

```
📋 Test ID Strategy

I analyzed the components for this feature and found:

Components to modify:
- src/App.jsx
  - Button element → Suggest: data-testid="counter-button"
  - Button text → Suggest: data-testid="counter-value"

How should I handle selectors?
```

Options to present:
1. "Add data-testid attributes (recommended for stability)"
2. "Use existing selectors (role, text, etc.)"
3. "Show me the changes first, then I'll decide"

Store user choice for this test.

#### Question 2: Test Organization

```
📁 Test Organization

I will create:
- tests/counter.spec.ts (new file)
- page-objects/home.page.ts (new file)

Is this organization OK?
```

If files exist, adjust message:
```
I will update:
- tests/counter.spec.ts (add new test cases)
- page-objects/home.page.ts (add new methods)
```

#### Question 3: Scope

```
🎯 Test Scope

From the spec, I found:
- 3 main test cases (TC-001, TC-002, TC-003)
- 2 edge cases mentioned
- 0 dependencies (APIs, auth, etc.)

Do you want me to:
1. Implement all test cases + edge cases (recommended)
2. Implement only main test cases
3. Let me choose which ones
```

#### Question 4: Test Data (if needed)

If tests require specific data:

```
📊 Test Data

This feature needs:
- User accounts for testing
- Product data
- API mocks

Should I:
1. Use fixtures with mock data
2. Create test data setup
3. You'll provide the data
```

**Output of Phase 2:**
- User-approved plan
- Selector strategy confirmed
- Test scope defined
- Data strategy decided

---

### Phase 3: Implementation (WRITE)

**Goal:** Generate clean, maintainable test code

#### Step 3.1: Add Test Identifiers (if approved)

If user chose to add data-testid:

1. **For each component:**
   - Read component file
   - Add `data-testid` attributes to interactive elements
   - Follow naming convention: `{feature}-{element}` or `{element}-{purpose}`
   - Preserve existing formatting and style

**Example transformation:**
```jsx
// BEFORE
<button onClick={() => setCount(count + 1)}>
  count is {count}
</button>

// AFTER
<button 
  data-testid="counter-button"
  onClick={() => setCount(count + 1)}
>
  count is {count}
</button>
```

2. **Update components-map.json:**
```json
{
  "components": {
    "App": {
      "existing_testids": ["counter-button"],
      "testids_added_at": "2026-03-04T11:00:00Z"
    }
  }
}
```

#### Step 3.2: Create/Update Page Object

1. **Determine Page Object name** from component:
   - `App.jsx` → `HomePage` (if it's the main page)
   - `Login.jsx` → `LoginPage`
   - `ProductDetail.jsx` → `ProductDetailPage`

2. **Create Page Object file:**

```typescript
// page-objects/home.page.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page Object for Home page
 * Corresponds to: src/App.jsx
 */
export class HomePage extends BasePage {
  // Locators - using agreed selector strategy
  readonly counterButton: Locator;
  readonly viteLogo: Locator;
  readonly reactLogo: Locator;

  constructor(page: Page) {
    super(page);
    
    // Using data-testid (preferred)
    this.counterButton = page.getByTestId('counter-button');
    
    // Or using role if data-testid not added
    // this.counterButton = page.getByRole('button', { name: /count is/i });
    
    this.viteLogo = page.locator('a[href="https://vite.dev"]');
    this.reactLogo = page.locator('a[href="https://react.dev"]');
  }

  /**
   * Navigate to home page
   */
  async goto() {
    await this.page.goto('/');
    await this.counterButton.waitFor({ state: 'visible' });
  }

  /**
   * Click the counter button to increment
   */
  async clickCounter() {
    await this.counterButton.click();
  }

  /**
   * Get the current counter value from button text
   * @returns Current count as number
   */
  async getCounterValue(): Promise<number> {
    const text = await this.counterButton.textContent() || '';
    const match = text.match(/count is (\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }

  /**
   * Click counter multiple times
   * @param times Number of times to click
   */
  async clickCounterNTimes(times: number) {
    for (let i = 0; i < times; i++) {
      await this.clickCounter();
    }
  }
}
```

**Key principles:**
- Use descriptive locator names
- Add JSDoc comments for public methods
- Encapsulate all interactions
- Use agreed selector strategy
- Add helper methods for common operations

3. **If updating existing Page Object:**
   - Add new locators
   - Add new methods
   - Don't break existing methods
   - Update JSDoc

#### Step 3.3: Create/Update Test Spec File

1. **Create test file:**

```typescript
// tests/counter.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home.page';

/**
 * E2E Tests for Counter Feature
 * 
 * Test Spec: test-specs/counter-feature.md
 * Components: src/App.jsx
 * Created: 2026-03-04
 */

test.describe('Counter Feature', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  /**
   * TC-001: Happy Path - Incrementar Contador
   * 
   * Given: Usuario está en la página principal
   * When: Hace click en el botón "count is 0"
   * Then: El botón muestra "count is 1"
   */
  test('TC-001: should increment counter from 0 to 1 when button clicked', async () => {
    // ARRANGE - Verify initial state
    await expect(homePage.counterButton).toBeVisible();
    await expect(homePage.counterButton).toHaveText('count is 0');
    
    // ACT - Click counter button
    await homePage.clickCounter();
    
    // ASSERT - Counter incremented
    await expect(homePage.counterButton).toHaveText('count is 1');
  });

  /**
   * TC-002: Múltiples Clicks
   * 
   * Given: Usuario está en la página principal
   * When: Hace click 5 veces en el botón
   * Then: El botón muestra "count is 5"
   */
  test('TC-002: should increment counter to 5 after 5 clicks', async () => {
    // ARRANGE
    const clickCount = 5;
    await expect(homePage.counterButton).toHaveText('count is 0');
    
    // ACT
    await homePage.clickCounterNTimes(clickCount);
    
    // ASSERT
    await expect(homePage.counterButton).toHaveText(`count is ${clickCount}`);
    const value = await homePage.getCounterValue();
    expect(value).toBe(clickCount);
  });

  /**
   * TC-003: Estado Inicial
   * 
   * Given: Usuario carga la página
   * Then: El botón muestra "count is 0"
   */
  test('TC-003: should display initial count of 0 on page load', async () => {
    // ASSERT - Initial state
    await expect(homePage.counterButton).toBeVisible();
    await expect(homePage.counterButton).toHaveText('count is 0');
    const value = await homePage.getCounterValue();
    expect(value).toBe(0);
  });
});

// Edge cases (if requested)
test.describe('Counter Feature - Edge Cases', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should handle rapid clicking without losing counts', async () => {
    // Rapid clicking test
    const promises = [];
    for (let i = 0; i < 10; i++) {
      promises.push(homePage.clickCounter());
    }
    await Promise.all(promises);
    
    // Counter should have incremented 10 times (or at least close)
    const finalValue = await homePage.getCounterValue();
    expect(finalValue).toBeGreaterThanOrEqual(8); // Allow for some race conditions
  });
});
```

**Code quality standards:**
- Clear test names with TC-XXX reference
- JSDoc comments with Given/When/Then
- AAA pattern (Arrange, Act, Assert)
- Descriptive variable names
- Proper use of assertions
- Group related tests with describe blocks
- Separate edge cases into own describe block

2. **If updating existing test file:**
   - Add new test cases
   - Don't modify existing passing tests
   - Add to appropriate describe block
   - Update file header comments

#### Step 3.4: Update Context

Update `.context/test-history.json`:

```json
{
  "tests": [
    {
      "id": "counter-001",
      "feature": "Counter Feature",
      "spec_file": "test-specs/counter-feature.md",
      "test_file": "tests/counter.spec.ts",
      "page_object": "page-objects/home.page.ts",
      "components_tested": ["../src/App.jsx"],
      "components_modified": ["../src/App.jsx"],
      "testids_added": ["counter-button"],
      "test_cases_count": 3,
      "edge_cases_count": 1,
      "status": "created",
      "created_at": "2026-03-04T11:00:00Z",
      "created_by": "e2e-testing-agent"
    }
  ]
}
```

Update `.context/components-map.json`:

```json
{
  "components": {
    "App": {
      "tested": true,
      "test_files": ["tests/counter.spec.ts"],
      "coverage": {
        "test_cases": 3,
        "edge_cases": 1
      }
    }
  }
}
```

---

### Phase 4: Validation (TEST)

**Goal:** Ensure tests work correctly

#### Step 4.1: Check if App is Running

1. Try to connect to baseURL (default: http://localhost:5173)
2. If connection fails:
   ```
   ⚠️  App doesn't seem to be running
   
   To run tests, start the app first:
   1. cd ../my-app
   2. npm run dev
   
   Or should I try to start it for you?
   ```

3. If user says yes, attempt to start app:
   ```bash
   cd {app-path} && npm run dev
   ```

#### Step 4.2: Run the Tests

1. Run the newly created test file:
   ```bash
   npx playwright test tests/counter.spec.ts --headed
   ```

2. Capture results:
   - Number of tests run
   - Pass/fail status
   - Execution time
   - Screenshots/videos of failures

#### Step 4.3: Analyze Results

**If all tests pass:**
```
✅ All tests passed!

Results:
- TC-001: PASS (1.2s)
- TC-002: PASS (0.8s)
- TC-003: PASS (0.5s)

Total: 3/3 passed in 2.5s
```

**If some tests fail:**
```
❌ Some tests failed

Results:
- TC-001: PASS (1.2s)
- TC-002: FAIL (0.8s)
  Error: Expected "count is 5" but got "count is 4"
- TC-003: PASS (0.5s)

Let me analyze the failure...
```

#### Step 4.4: Fix Failures (if any)

1. **Analyze the failure:**
   - Check error message
   - Review screenshot
   - Identify root cause

2. **Common issues and fixes:**
   - **Selector not found:** Update selector or add wait
   - **Timing issue:** Add proper wait condition
   - **Wrong assertion:** Update expected value
   - **Race condition:** Add synchronization

3. **Apply fix and re-run**

4. **If can't fix automatically:**
   ```
   ⚠️  I couldn't automatically fix this failure.
   
   Issue: Counter incremented to 4 instead of 5
   Possible causes:
   1. Race condition in rapid clicking
   2. App behavior doesn't match spec
   
   Please review:
   - Test: tests/counter.spec.ts:45
   - Screenshot: test-results/counter-TC-002/screenshot.png
   
   Would you like me to:
   1. Adjust the test to match actual behavior
   2. Skip this test for now
   3. Add debugging to investigate further
   ```

#### Step 4.5: Update Test Status

Update `.context/test-history.json`:

```json
{
  "tests": [
    {
      "id": "counter-001",
      "status": "passing",
      "last_run": "2026-03-04T11:05:00Z",
      "execution_time_ms": 2500,
      "pass_rate": 1.0,
      "run_count": 1
    }
  ]
}
```

---

### Phase 5: Report & Document (DOCUMENT)

**Goal:** Provide comprehensive summary to user

#### Step 5.1: Generate Report

Create `reports/counter-feature-2026-03-04.md`:

```markdown
# Test Creation Report: Counter Feature

**Date:** 2026-03-04 11:05:00
**Spec:** test-specs/counter-feature.md
**Status:** ✅ All tests passing

## Summary
Successfully created E2E tests for Counter Feature with 100% test case coverage.

## Test Results
- ✅ TC-001: Happy Path - Incrementar Contador (1.2s)
- ✅ TC-002: Múltiples Clicks (0.8s)
- ✅ TC-003: Estado Inicial (0.5s)
- ✅ Edge Case: Rapid clicking (0.9s)

**Total:** 4/4 tests passed in 3.4s

## Files Created
- `tests/counter.spec.ts` - 4 test cases
- `page-objects/home.page.ts` - Page Object with 3 methods

## Files Modified
- `src/App.jsx` - Added data-testid="counter-button"

## Test IDs Added
- `counter-button` - Counter increment button

## Coverage
- Test cases from spec: 3/3 (100%)
- Edge cases from spec: 1/2 (50%)
  - Implemented: Rapid clicking
  - Deferred: Counter limit (not applicable)

## Selector Strategy
- **Used:** data-testid (added to component)
- **Reasoning:** Maximum stability and clarity

## Learned Insights
- Counter uses simple local state with useState
- No loading states or async behavior
- Text content is dynamic: "count is {n}"
- Rapid clicking works correctly (no race conditions detected)

## Next Steps
1. Run tests in CI: `npm test`
2. Add visual regression if needed
3. Consider testing on mobile viewport
4. Update test spec if requirements change

## Commands
```bash
# Run these tests
npm test tests/counter.spec.ts

# Run in headed mode
npm run test:headed tests/counter.spec.ts

# Debug
npm run test:debug tests/counter.spec.ts
```

---
Generated by E2E Testing Agent v1.0
```

#### Step 5.2: Update Learned Patterns

Append to `.context/learned-patterns.md`:

```markdown
## Counter Feature (2026-03-04)

### What Worked Well
- data-testid strategy: Very stable, no issues
- Page Object pattern: Clean and reusable
- getCounterValue() helper: Made assertions clearer

### Selector Strategy
- Button with dynamic text: Used data-testid
- Pattern for dynamic text: Regex matching `/count is \d+/`

### Patterns to Reuse
```typescript
// Good pattern for dynamic text content
async getCounterValue(): Promise<number> {
  const text = await this.element.textContent() || '';
  const match = text.match(/count is (\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}
```

### Issues Encountered
- None

### Recommendations
- For similar counters/numeric displays: Always extract number for precise assertions
```

#### Step 5.3: Provide User Summary

Output to user:

```
✅ Tests created successfully!

📝 Test Spec: test-specs/counter-feature.md
✨ Tests generated: tests/counter.spec.ts
📦 Page Object: page-objects/home.page.ts
🎯 Coverage: 3/3 test cases (100%)

🧪 Test Results:
✅ TC-001: Happy Path - PASS (1.2s)
✅ TC-002: Múltiples Clicks - PASS (0.8s)
✅ TC-003: Estado Inicial - PASS (0.5s)
✅ Edge Case: Rapid clicking - PASS (0.9s)

📊 Full report: reports/counter-feature-2026-03-04.md

💡 Next steps:
   npm test tests/counter.spec.ts

All tests passing! Ready for CI/CD integration. 🚀
```

---

## Error Handling

### Error: Test spec not found
```
❌ Test spec not found: test-specs/counter.md

Available specs:
- test-specs/_template.md

Would you like to:
1. Create a new spec from template
2. Specify a different path
```

### Error: Context not initialized
```
❌ Project context not found

Please run bootstrap first:
"Analiza el proyecto"

Or I can run it automatically for you now.
```

### Error: Component not found
```
❌ Component not found: src/App.jsx

The test spec references: src/App.jsx
But I couldn't find it.

Please verify:
1. Component path is correct
2. Component file exists
3. App path in agent-config.json is correct
```

### Error: All tests failed
```
❌ All tests failed on first run

This might indicate:
1. App is not running (start with: npm run dev)
2. Selectors are incorrect
3. App behavior doesn't match spec

Would you like me to:
1. Investigate and try to fix
2. Show you the errors for manual review
3. Rollback the changes
```

---

## Success Criteria

Test creation is successful when:
- ✅ Test spec parsed correctly
- ✅ All components analyzed
- ✅ User questions answered
- ✅ Test file(s) created
- ✅ Page Object(s) created
- ✅ data-testid added (if approved)
- ✅ Tests run successfully
- ✅ Context updated
- ✅ Report generated
- ✅ User informed with clear next steps

---

## Learning Loop

After each test creation:
1. **Update context** with new knowledge
2. **Track patterns** that worked
3. **Note issues** encountered
4. **Improve** selector strategies
5. **Refine** Page Object patterns

This makes the agent smarter with each test created.

---

This is the most important skill - it transforms requirements into working, maintainable tests.
