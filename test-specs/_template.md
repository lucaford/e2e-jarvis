---
feature: [Feature Name]
app-path: ../my-app
priority: high|medium|low
author: [Your Name]
date: YYYY-MM-DD
---

# Feature: [Feature Name]

> Brief description of what this feature does and why it's important to test.

---

## User Story

**As a** [type of user]  
**I want** [to perform some action]  
**So that** [I can achieve some goal]

---

## User Journey / Flow

Describe the step-by-step flow a user takes:

1. User navigates to the home page
2. User clicks on [specific element]
3. User sees [expected result]
4. User performs [another action]
5. System responds with [expected behavior]

---

## Test Cases

### TC-001: [Test Case Name - Happy Path]

**Description:** Brief description of what this test validates

**Given:** Initial state or preconditions  
**When:** User action or trigger  
**Then:** Expected outcome or result

**Priority:** High | Medium | Low

**Notes:** Any additional context or considerations

---

### TC-002: [Test Case Name - Alternative Flow]

**Description:** Brief description

**Given:** [Precondition]  
**When:** [Action]  
**Then:** [Expected result]

**Priority:** High | Medium | Low

---

### TC-003: [Test Case Name - Error Scenario]

**Description:** Brief description of error case

**Given:** [Precondition]  
**When:** [Action that triggers error]  
**Then:** [Expected error handling]

**Priority:** High | Medium | Low

---

## Components Involved

List all components that are part of this feature:

- `src/ComponentName.jsx` - Brief description of its role
- `src/AnotherComponent.jsx` - Brief description

---

## Edge Cases

List edge cases or unusual scenarios to test:

- **Edge Case 1:** What happens when [unusual situation]?
- **Edge Case 2:** How does it handle [boundary condition]?
- **Edge Case 3:** What if [race condition or timing issue]?

---

## Dependencies

### APIs
- None
- OR: List API endpoints used: `GET /api/users`, `POST /api/login`

### Authentication
- Not required
- OR: Requires logged-in user with [specific permissions]

### External Services
- None
- OR: List services: Stripe, Auth0, Google Maps, etc.

### Test Data
- None
- OR: Describe data needs: User accounts, product catalog, etc.

### State/Storage
- No persistent state
- OR: Uses localStorage, sessionStorage, cookies for [purpose]

---

## Acceptance Criteria

Checklist of what must be true for tests to be considered complete:

- [ ] All main test cases (TC-001, TC-002, TC-003) pass
- [ ] Edge cases are covered
- [ ] Tests use stable selectors (data-testid preferred)
- [ ] Tests follow Page Object Model
- [ ] Tests are independent and can run in any order
- [ ] Tests run in under [X] seconds
- [ ] Tests pass in all browsers (Chrome, Firefox, Safari)
- [ ] Tests are documented and readable

---

## Additional Notes

Any other information that might be useful:

- Known issues or limitations
- Related features or tests
- Performance considerations
- Browser-specific behavior
- Mobile vs desktop differences
- Future enhancements

---

## Example Interactions

Optional: Provide examples of actual user interactions

```
User clicks: [Button Text]
User types: "example@email.com"
User expects to see: "Success message"
```

---

## Screenshots or Mockups

Optional: Reference screenshots or designs

- Link to Figma/design: [URL]
- Screenshot: [filename or description]

---

## Questions for Clarification

Optional: List any uncertainties

- [ ] What should happen when [scenario]?
- [ ] Should we test [specific behavior]?
- [ ] How should errors be displayed?

---

## Instructions for Agent

Once this spec is complete, tell the agent:

```
"Crea tests E2E para [feature-name]"
```

The agent will:
1. Read this specification
2. Analyze the components
3. Ask clarifying questions
4. Generate tests following best practices
5. Add data-testid attributes if needed
6. Run tests to verify they work
7. Generate a report

---

**Template Version:** 1.0  
**Last Updated:** 2026-03-04
