---
skill: add-testids
version: 1.0
triggers:
  - "agrega test id*"
  - "añade data-testid*"
  - "add test identifiers*"
  - "agregar data-testid*"
---

# Skill: Add Test Identifiers

## Purpose
Add `data-testid` attributes to components to enable robust, stable test selectors.

This skill can be used standalone or as part of the create-test skill.

## When to Use
- When creating new tests that need reliable selectors
- When refactoring tests to use more stable selectors
- When a component doesn't have test IDs and tests are breaking
- When explicitly requested by the developer

## Input
- Component file path(s)
- Optional: Specific elements to add test IDs to
- Optional: Preferred naming convention

## Process

### Step 1: Identify Target Components

**Option A - User specifies:**
```
"Agrega data-testid a src/App.jsx"
```

**Option B - From context:**
- Read `.context/components-map.json`
- Find components without test IDs
- Suggest which ones to add

**Option C - From test failure:**
- Analyze failing test
- Identify which elements need test IDs

### Step 2: Analyze Components

For each target component:

1. **Read the component file**
2. **Identify interactive elements:**
   - `<button>` - All buttons
   - `<input>` - All inputs
   - `<a>` - Important links
   - `<form>` - Forms
   - `<select>` - Dropdowns
   - Elements with `onClick`, `onChange`, etc.

3. **Check for existing test IDs:**
   - Skip elements that already have `data-testid`
   - Note which elements need test IDs

4. **Generate suggested test ID names:**

**Naming Convention:**
```
{feature}-{element}-{action?}
or
{element}-{purpose}
```

**Examples:**
- Button that submits: `submit-button`
- Email input: `email-input`
- Counter button: `counter-button`
- Close modal button: `modal-close-button`
- Product title: `product-title`
- User avatar: `user-avatar`

**Framework-specific patterns:**
- React: `data-testid="element-name"`
- Vue: `data-testid="element-name"`
- Angular: `data-testid="element-name"`
- Svelte: `data-testid="element-name"`

### Step 3: Present Plan to User

```
📋 Adding Test IDs to: src/App.jsx

Elements found:
1. Button (counter increment)
   → Suggested: data-testid="counter-button"
   
2. Link (Vite logo)
   → Suggested: data-testid="vite-logo-link"
   
3. Link (React logo)
   → Suggested: data-testid="react-logo-link"

Proceed with these names? (or suggest alternatives)
```

**Allow user to:**
- Approve all
- Modify specific names
- Skip specific elements
- Cancel operation

### Step 4: Apply Changes

For each approved element:

1. **Locate the element in the file**
2. **Add data-testid attribute**
3. **Preserve formatting:**
   - Match existing indentation
   - Follow component's style (single-line vs multi-line props)
   - Keep JSX formatting consistent

**Example transformations:**

**React/JSX:**
```jsx
// Before
<button onClick={() => setCount(count + 1)}>
  count is {count}
</button>

// After
<button 
  data-testid="counter-button"
  onClick={() => setCount(count + 1)}
>
  count is {count}
</button>
```

**Vue:**
```vue
<!-- Before -->
<button @click="increment">
  {{ count }}
</button>

<!-- After -->
<button 
  data-testid="counter-button"
  @click="increment"
>
  {{ count }}
</button>
```

**Angular:**
```html
<!-- Before -->
<button (click)="increment()">
  {{ count }}
</button>

<!-- After -->
<button 
  data-testid="counter-button"
  (click)="increment()"
>
  {{ count }}
</button>
```

### Step 5: Update Context

Update `.context/components-map.json`:

```json
{
  "components": {
    "App": {
      "existing_testids": ["counter-button", "vite-logo-link", "react-logo-link"],
      "testids_added_at": "2026-03-04T11:30:00Z",
      "testids_added_by": "e2e-testing-agent"
    }
  },
  "statistics": {
    "components_with_testids": 1
  }
}
```

### Step 6: Report Results

```
✅ Test IDs added successfully!

Modified: src/App.jsx
Added:
- data-testid="counter-button" (button)
- data-testid="vite-logo-link" (link)
- data-testid="react-logo-link" (link)

Usage in tests:
```typescript
page.getByTestId('counter-button')
page.getByTestId('vite-logo-link')
page.getByTestId('react-logo-link')
```

Context updated. The agent will now use these test IDs in future tests.
```

---

## Best Practices

### DO:
- ✅ Use descriptive, semantic names
- ✅ Follow kebab-case convention
- ✅ Be consistent across the project
- ✅ Add test IDs to all interactive elements
- ✅ Group related elements with common prefix

### DON'T:
- ❌ Use generic names: `button1`, `button2`
- ❌ Use implementation details: `handleClick-button`
- ❌ Use dynamic/generated values: `item-${id}`
- ❌ Use auto-incrementing numbers unless necessary

### Naming Patterns:

**Forms:**
```html
<form data-testid="login-form">
  <input data-testid="login-email-input" />
  <input data-testid="login-password-input" />
  <button data-testid="login-submit-button">Submit</button>
</form>
```

**Navigation:**
```html
<nav data-testid="main-nav">
  <a data-testid="nav-home-link">Home</a>
  <a data-testid="nav-about-link">About</a>
  <a data-testid="nav-contact-link">Contact</a>
</nav>
```

**Cards/Lists:**
```html
<div data-testid="product-card">
  <h3 data-testid="product-title">Product Name</h3>
  <p data-testid="product-price">$99</p>
  <button data-testid="product-add-to-cart-button">Add to Cart</button>
</div>
```

---

## Special Cases

### Dynamic Lists
For lists where items are dynamic, use index or ID:

```jsx
{products.map((product, index) => (
  <div 
    key={product.id}
    data-testid={`product-card-${product.id}`}
  >
    {/* ... */}
  </div>
))}
```

**In tests:**
```typescript
await page.getByTestId('product-card-123').click();
```

### Conditional Elements
Add test IDs even if element is conditionally rendered:

```jsx
{isLoggedIn && (
  <button data-testid="logout-button">
    Logout
  </button>
)}
```

### Nested Components
Use hierarchical naming:

```jsx
<Modal>
  <div data-testid="modal-header">
    <button data-testid="modal-close-button">×</button>
  </div>
  <div data-testid="modal-body">
    {/* ... */}
  </div>
  <div data-testid="modal-footer">
    <button data-testid="modal-cancel-button">Cancel</button>
    <button data-testid="modal-confirm-button">Confirm</button>
  </div>
</Modal>
```

---

## Error Handling

### Error: Component file not found
```
❌ Component not found: src/App.jsx

Please verify the path is correct.
```

### Error: Component has no interactive elements
```
⚠️  No interactive elements found in: src/App.jsx

This component may be:
- Display-only (no user interactions)
- Already has test IDs on all elements
- Uses custom components that need separate analysis
```

### Error: Failed to parse component
```
❌ Could not parse: src/App.jsx

Possible reasons:
- Syntax error in component
- Unsupported framework/syntax
- File is not a component

Please check the file and try again.
```

---

## Integration with create-test

This skill is automatically invoked by `create-test` when:
1. User chooses to add test IDs
2. Components don't have existing test IDs
3. Tests require stable selectors

The create-test skill will:
1. Call add-testids skill
2. Wait for completion
3. Use the new test IDs in generated tests
4. Update Page Objects with new selectors

---

## Success Criteria

Adding test IDs is successful when:
- ✅ All target elements identified
- ✅ Test ID names follow convention
- ✅ User approved the names
- ✅ Attributes added to component(s)
- ✅ Formatting preserved
- ✅ Context updated
- ✅ User informed with usage examples

---

This skill makes tests more reliable by providing explicit, stable test hooks.
