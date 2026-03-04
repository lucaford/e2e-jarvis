---
feature: [Feature Name]
app-path: ../my-app
priority: high|medium|low
author: [Your Name]
date: YYYY-MM-DD
---

# Feature: [Feature Name]

> Brief description of what this feature does from the user's perspective.

---

## Context

Describe the feature and what the user can do:

- What is this feature?
- Who is it for?
- What problem does it solve?
- How does the user interact with it?

**Example:**
```
This is a login form that allows users to authenticate. Users need to enter 
their email and password. Upon successful login, they are redirected to the 
dashboard. Invalid credentials show an error message.
```

---

## User Journey

Describe the main flow(s) a user takes through this feature:

1. User starts at [page/state]
2. User does [action]
3. System responds with [behavior]
4. User sees [result]
5. User can then [next action]

**Example:**
```
1. User navigates to /login
2. User enters email and password
3. User clicks "Login" button
4. System validates credentials
5. User is redirected to dashboard (success) OR sees error message (failure)
```

---

## Components Involved

List the component files that implement this feature:

- `src/Login.jsx` - Main login form component
- `src/AuthButton.jsx` - Submit button
- `src/ErrorMessage.jsx` - Error display component

**Note:** The agent will analyze these files to identify all interactive elements.

---

## Acceptance Criteria

What must be true for this feature to be considered complete and working?

- [ ] User can successfully login with valid credentials
- [ ] User sees error message with invalid credentials
- [ ] Form validates email format
- [ ] Password field is masked
- [ ] Login button is disabled while submitting
- [ ] User is redirected after successful login
- [ ] Error messages are clear and helpful

---

## Known Edge Cases (Optional)

If you're aware of specific edge cases, list them here. Otherwise, the agent will propose them:

- What happens with empty fields?
- What if API is down?
- What about very long passwords?
- Network timeout scenarios?

---

## Dependencies (Optional)

### APIs
- `POST /api/auth/login` - Authentication endpoint

### Authentication
- Feature IS the authentication system

### External Services
- None

### Test Data Needs
- Valid test user credentials
- Invalid credentials for negative tests

### State/Storage
- Stores JWT token in localStorage on success

---

## Additional Context (Optional)

Any other information that helps understand the feature:

- Security considerations
- Performance requirements
- Browser compatibility needs
- Mobile vs desktop differences
- Known limitations
- Future enhancements planned

---

## Instructions for Agent

Once you've filled in the context above, tell the agent:

```
"Analiza y crea tests para [feature-name]"
```

**The agent will then:**

1. ✅ Read this specification and context
2. ✅ Analyze all components listed
3. ✅ Identify ALL interactive elements (buttons, inputs, links, forms, etc.)
4. ✅ **PROPOSE comprehensive test cases** including:
   - Happy path scenarios
   - Error scenarios
   - Edge cases
   - Boundary conditions
   - User experience scenarios
5. ✅ Ask you to approve or modify the proposed test cases
6. ✅ Generate complete tests with Page Objects
7. ✅ Add data-testid attributes (with your approval)
8. ✅ Run the tests
9. ✅ Generate detailed report

**The agent is the testing expert.** You provide the context and criteria, the agent figures out HOW to test it comprehensively.

---

**Template Version:** 2.0 (Autonomous Agent Mode)  
**Last Updated:** 2026-03-04

## What Changed from v1.0

**v1.0:** Developer had to write detailed test cases (TC-001, TC-002, etc.)
**v2.0:** Developer provides context, agent proposes test cases

**Why?**
- Agent is the testing expert
- Faster for developers
- More comprehensive coverage (agent knows what to test)
- Developer focuses on "what" not "how"
