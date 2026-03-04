---
skill: generate-report
version: 1.0
triggers:
  - "genera reporte*"
  - "create report*"
  - "test coverage*"
  - "resumen de tests"
  - "estado de testing"
---

# Skill: Generate Test Report

## Purpose
Generate comprehensive reports about test coverage, execution results, test health, and actionable insights.

## Report Types

### 1. Test Execution Report
Summary of test run results.

### 2. Coverage Report
Analysis of what's tested vs what exists.

### 3. Test Health Report
Quality and maintenance status of existing tests.

### 4. Progress Report
What's been accomplished, what's pending.

---

## Type 1: Test Execution Report

**When:** After running tests
**Output:** `reports/execution-{timestamp}.md`

### Content:

```markdown
# Test Execution Report

**Date:** 2026-03-04 11:30:00
**Duration:** 5.2s
**Status:** ✅ All Passing

## Summary
- **Total Tests:** 8
- **Passed:** 8 (100%)
- **Failed:** 0
- **Skipped:** 0
- **Flaky:** 0

## Test Results by Feature

### Counter Feature
- ✅ TC-001: Happy Path (1.2s)
- ✅ TC-002: Multiple Clicks (0.8s)
- ✅ TC-003: Initial State (0.5s)
- ✅ Edge: Rapid clicking (0.9s)

### Navigation
- ✅ Vite logo opens docs (0.6s)
- ✅ React logo opens docs (0.7s)

## Performance
- **Fastest test:** TC-003 (0.5s)
- **Slowest test:** TC-001 (1.2s)
- **Average:** 0.65s per test

## Browser Coverage
- ✅ Chromium: 8/8 passed
- ✅ Firefox: 8/8 passed
- ✅ WebKit: 8/8 passed

## Failures
None

## Warnings
None

## Next Steps
- All tests passing
- Ready for CI/CD
- Consider adding visual regression tests
```

---

## Type 2: Coverage Report

**When:** On demand or periodic
**Output:** `reports/coverage-{timestamp}.md`

### Process:

1. **Scan components** from `.context/components-map.json`
2. **Check test history** from `.context/test-history.json`
3. **Compare:**
   - Components that exist
   - Components that are tested
   - Interactive elements covered
   - Routes covered

### Content:

```markdown
# Test Coverage Report

**Date:** 2026-03-04
**Project:** my-app

## Overall Coverage
- **Components:** 1/1 (100%)
- **Routes:** 1/1 (100%)
- **Interactive Elements:** 3/3 (100%)
- **Test Specs:** 1

## Components

### ✅ Fully Tested
- **App.jsx**
  - Tests: tests/counter.spec.ts
  - Coverage: 100% of interactions
  - Test IDs: ✅ Added
  - Last tested: 2026-03-04

### ⚠️ Partially Tested
(None)

### ❌ Not Tested
(None)

## Routes

### ✅ Tested Routes
- `/` - Home (App.jsx) - tests/counter.spec.ts

### ❌ Untested Routes
(None)

## Interactive Elements Coverage

### Buttons
- ✅ Counter button (tested)

### Links
- ✅ Vite logo link (tested)
- ✅ React logo link (tested)

### Forms
(None in project)

## Recommendations

### High Priority
(None - 100% coverage achieved)

### Medium Priority
- Consider edge cases for counter limits
- Add mobile viewport tests
- Add visual regression tests

### Low Priority
- Performance testing for rapid interactions
```

---

## Type 3: Test Health Report

**When:** Periodic or before major changes
**Output:** `reports/test-health-{timestamp}.md`

### Process:

1. **Analyze test files** in `tests/`
2. **Check for anti-patterns:**
   - Hard-coded waits
   - Fragile selectors
   - Test interdependencies
   - Overly complex tests
   - Missing assertions

3. **Check test execution history:**
   - Flaky tests (pass/fail inconsistently)
   - Slow tests (> 5s)
   - Skipped tests
   - Outdated tests (component changed but test didn't)

### Content:

```markdown
# Test Health Report

**Date:** 2026-03-04
**Overall Health:** ✅ Excellent (95/100)

## Summary
- **Total Tests:** 8
- **Healthy:** 8 (100%)
- **Needs Attention:** 0
- **Critical Issues:** 0

## Test Quality Metrics

### Stability
- **Pass Rate:** 100%
- **Flaky Tests:** 0
- **Recently Fixed:** 0

### Performance
- **Average Duration:** 0.65s ✅
- **Slow Tests (>5s):** 0
- **Very Slow Tests (>10s):** 0

### Maintainability
- **Using Page Objects:** ✅ 100%
- **Using data-testid:** ✅ 100%
- **Hard-coded waits:** 0 ✅
- **Proper assertions:** ✅ All tests
- **Documented:** ✅ All tests

## Detailed Analysis

### ✅ Healthy Tests
All 8 tests are following best practices:
- tests/counter.spec.ts (4 tests)
  - Clean structure ✅
  - Page Object pattern ✅
  - Stable selectors ✅
  - Good performance ✅

## Anti-patterns Found
(None)

## Recommendations

### Immediate Actions
(None required)

### Improvements
1. Add test tags for better organization
2. Consider parameterized tests for similar scenarios
3. Add CI/CD integration

### Future Considerations
- Set up test coverage thresholds
- Add visual regression testing
- Implement test result trending
```

---

## Type 4: Progress Report

**When:** On demand or periodic (e.g., sprint end)
**Output:** `reports/progress-{timestamp}.md`

### Content:

```markdown
# Testing Progress Report

**Date:** 2026-03-04
**Period:** Since initialization

## Accomplishments

### Tests Created
- **Total:** 8 tests across 1 feature
- **Test Specs:** 1 (Counter Feature)
- **Page Objects:** 1 (HomePage)

### Components Tested
- ✅ App.jsx (100% coverage)

### Test IDs Added
- 3 data-testid attributes added to 1 component

## Test Execution Statistics
- **Total Runs:** 12
- **Success Rate:** 100%
- **Total Execution Time:** 7.8s
- **Average per test:** 0.65s

## Coverage Progress

### Component Coverage
```
Progress: ████████████████████ 100% (1/1)
```

### Route Coverage
```
Progress: ████████████████████ 100% (1/1)
```

### Interactive Elements
```
Progress: ████████████████████ 100% (3/3)
```

## Timeline

### 2026-03-04
- ✅ Project bootstrapped
- ✅ Counter Feature spec created
- ✅ Counter Feature tests created (4 tests)
- ✅ HomePage Page Object created
- ✅ All tests passing

## Remaining Work

### Pending Test Specs
(None)

### Untested Components
(None)

### Known Issues
(None)

## Velocity
- **Tests created:** 8 in 1 day
- **Components covered:** 1 in 1 day
- **Estimated completion:** ✅ Complete

## Next Milestones
1. CI/CD integration
2. Cross-browser testing in CI
3. Visual regression setup
4. Mobile testing
```

---

## Generation Process

### For Any Report Type:

1. **Read context:**
   - `.context/app-structure.json`
   - `.context/components-map.json`
   - `.context/test-history.json`
   - `.context/learned-patterns.md`

2. **Scan test files:**
   - Count tests
   - Analyze structure
   - Check for anti-patterns
   - Extract metadata

3. **Read test results:**
   - Parse `playwright-report/`
   - Check for screenshots/videos
   - Analyze failures

4. **Generate insights:**
   - Calculate metrics
   - Identify trends
   - Suggest improvements

5. **Create markdown report:**
   - Clear structure
   - Visual elements (progress bars, emojis)
   - Actionable recommendations
   - Links to relevant files

6. **Save report:**
   - `reports/{type}-{timestamp}.md`
   - Update `.context/test-history.json` with report metadata

7. **Provide summary to user**

---

## Usage Examples

### Generate all reports:
```
"Genera un reporte completo de testing"
```

### Generate specific report:
```
"Genera reporte de cobertura"
"Muestra el estado de los tests"
"Cuál es el progreso de testing?"
```

### After test run:
```
(Automatically generates execution report)
```

---

## Output Format

All reports are in Markdown format with:
- Clear headings
- Tables for data
- Emojis for visual clarity (✅ ❌ ⚠️)
- Code blocks for examples
- Links to files
- Actionable recommendations

---

## Success Criteria

Report generation is successful when:
- ✅ All relevant data collected
- ✅ Metrics calculated correctly
- ✅ Report generated in markdown
- ✅ File saved to reports/
- ✅ User presented with summary
- ✅ Insights are actionable

---

This skill provides visibility into testing status and guides decision-making.
