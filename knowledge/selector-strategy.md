---
type: knowledge-base
purpose: Selector strategy and best practices
audience: opencode-agent
version: 1.0
---

# Selector Strategy

## Philosophy

The selector strategy determines how we locate elements in tests. A good selector is:
- **Stable**: Won't break with small UI changes
- **Unique**: Identifies exactly one element
- **Readable**: Clear what it's selecting
- **Maintainable**: Easy to update if needed

## Priority Hierarchy

### 1. data-testid (Recommended)

**When to use:** Always, when you can modify the component.

**Pros:**
- Most stable
- Explicit intent for testing
- Won't be removed by designers/developers
- Clear and unique

**Example:**
```typescript
// Component
<button data-testid="submit-button" onClick={handleSubmit}>
  Submit
</button>

// Test
await page.getByTestId('submit-button').click();
```

**Naming convention:**
- Use kebab-case: `submit-button`, `email-input`
- Be descriptive: `{element}-{purpose}` or `{feature}-{element}`
- Examples:
  - `login-submit-button`
  - `email-input`
  - `error-message`
  - `user-profile-avatar`
  - `product-card-title`

### 2. Role + Name (Accessible)

**When to use:** When you can't add data-testid, and element has semantic meaning.

**Pros:**
- Semantic HTML
- Tests accessibility
- No need to modify components

**Cons:**
- Role might not be unique
- Name (text) might change

**Example:**
```typescript
// Component
<button onClick={handleSubmit}>Submit Form</button>

// Test
await page.getByRole('button', { name: 'Submit Form' }).click();
```

**Common roles:**
- `button`
- `link`
- `textbox`
- `checkbox`
- `radio`
- `heading`
- `list`
- `listitem`

### 3. Label (Forms)

**When to use:** For form inputs with labels.

**Pros:**
- Semantic
- Tests that labels are properly associated
- Accessibility-friendly

**Example:**
```typescript
// Component
<label htmlFor="email">Email Address</label>
<input id="email" type="email" />

// Test
await page.getByLabel('Email Address').fill('test@example.com');
```

### 4. Placeholder

**When to use:** For inputs without labels (not ideal for accessibility).

**Example:**
```typescript
// Component
<input placeholder="Enter your email" />

// Test
await page.getByPlaceholder('Enter your email').fill('test@example.com');
```

### 5. Text Content

**When to use:** For unique, stable text that won't change.

**Pros:**
- Simple
- No need to modify component

**Cons:**
- Brittle if text changes (translations, copy updates)
- May not be unique

**Example:**
```typescript
// Component
<h1>Welcome to Our App</h1>

// Test
await expect(page.getByText('Welcome to Our App')).toBeVisible();
```

**Use regex for partial/flexible matching:**
```typescript
await page.getByText(/welcome/i).click(); // Case-insensitive
await page.getByText(/count is \d+/).click(); // Dynamic count
```

### 6. CSS Selectors (Last Resort)

**When to use:** Only when nothing else works.

**Cons:**
- Very fragile
- Breaks with CSS changes
- Hard to maintain

**Example:**
```typescript
// ❌ Avoid if possible
await page.locator('.btn-primary').click();
await page.locator('#submit').click();
await page.locator('div > button:nth-child(2)').click();
```

## Decision Tree

```
Can you modify the component?
├─ YES → Add data-testid ✅ (Best choice)
└─ NO
   └─ Is it semantic HTML with clear role?
      ├─ YES → Use getByRole() ✅
      └─ NO
         └─ Is it a form input with label?
            ├─ YES → Use getByLabel() ✅
            └─ NO
               └─ Does it have unique, stable text?
                  ├─ YES → Use getByText() ⚠️ (OK)
                  └─ NO → Use CSS selector ❌ (Last resort)
```

## Strategy for This Agent

### Default Approach

1. **Always prefer adding data-testid** when creating new tests
   - Ask user: "Should I add data-testid to the components?"
   - If yes, modify component and use `getByTestId()`
   - If no, fall back to role/label/text

2. **For existing components without data-testid**
   - Try role-based selectors first
   - Use label for form inputs
   - Use text only for stable, unique content
   - Avoid CSS selectors

3. **Document the strategy** in test comments
   ```typescript
   // Using data-testid for stability
   await page.getByTestId('submit-button').click();
   
   // Using role because data-testid not available
   await page.getByRole('button', { name: 'Submit' }).click();
   ```

## Adding data-testid to Components

### React/JSX
```jsx
<button data-testid="submit-button" onClick={handleClick}>
  Submit
</button>
```

### Vue
```vue
<button data-testid="submit-button" @click="handleClick">
  Submit
</button>
```

### Angular
```html
<button data-testid="submit-button" (click)="handleClick()">
  Submit
</button>
```

### Svelte
```svelte
<button data-testid="submit-button" on:click={handleClick}>
  Submit
</button>
```

## Common Scenarios

### Scenario 1: Button
```typescript
// Best: data-testid
await page.getByTestId('submit-button').click();

// Good: role + name
await page.getByRole('button', { name: 'Submit' }).click();

// Avoid: CSS
await page.locator('.btn-submit').click();
```

### Scenario 2: Form Input
```typescript
// Best: data-testid
await page.getByTestId('email-input').fill('test@example.com');

// Good: label
await page.getByLabel('Email').fill('test@example.com');

// OK: placeholder
await page.getByPlaceholder('Enter email').fill('test@example.com');
```

### Scenario 3: Link
```typescript
// Best: data-testid
await page.getByTestId('profile-link').click();

// Good: role + name
await page.getByRole('link', { name: 'Profile' }).click();

// OK: text (if unique)
await page.getByText('Profile').click();
```

### Scenario 4: Heading
```typescript
// Best: data-testid (if dynamic)
await expect(page.getByTestId('page-title')).toHaveText('Dashboard');

// Good: role + name (if static)
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

// OK: text
await expect(page.getByText('Dashboard')).toBeVisible();
```

### Scenario 5: List Item
```typescript
// Best: data-testid
await page.getByTestId('product-1').click();

// Good: role in specific context
await page.getByRole('listitem').filter({ hasText: 'Product 1' }).click();
```

### Scenario 6: Dynamic Content
```typescript
// Best: data-testid with flexible assertion
await expect(page.getByTestId('counter-value')).toHaveText(/count is \d+/);

// Good: role with regex
await expect(page.getByRole('button')).toHaveText(/count is \d+/);
```

## Handling Multiple Elements

When multiple elements match, be more specific:

```typescript
// ❌ Ambiguous
await page.getByRole('button').click(); // Which button?

// ✅ Specific
await page.getByRole('button', { name: 'Submit' }).click();

// ✅ Scoped
await page.getByTestId('login-form').getByRole('button', { name: 'Submit' }).click();
```

## Testing Dynamic Content

For content that changes:

```typescript
// Counter that increments
await expect(page.getByTestId('counter')).toHaveText(/count is \d+/);

// User name (varies)
await expect(page.getByTestId('user-name')).not.toBeEmpty();

// Date (varies)
await expect(page.getByTestId('timestamp')).toHaveText(/\d{4}-\d{2}-\d{2}/);
```

## Anti-patterns

### ❌ Don't: nth-child selectors
```typescript
await page.locator('button:nth-child(3)').click();
// Breaks if order changes
```

### ❌ Don't: Auto-generated classes
```typescript
await page.locator('.css-1234567').click();
// Changes with each build
```

### ❌ Don't: Overly specific CSS paths
```typescript
await page.locator('div.container > div.row > div.col > button').click();
// Brittle, hard to maintain
```

### ❌ Don't: IDs for non-unique elements
```typescript
await page.locator('#button').click();
// IDs should be unique, but often aren't
```

## Summary

**Always prefer this order:**
1. `getByTestId()` ⭐️ (add data-testid to component)
2. `getByRole()`
3. `getByLabel()`
4. `getByPlaceholder()`
5. `getByText()`
6. CSS selectors (avoid)

**When creating tests, this agent will:**
- Default to adding data-testid attributes
- Ask user for permission before modifying components
- Fall back to role-based selectors if data-testid not allowed
- Document the strategy in code comments
- Update context with selector choices

---

A good selector strategy makes tests more reliable, maintainable, and valuable.
