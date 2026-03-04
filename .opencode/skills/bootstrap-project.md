---
skill: bootstrap-project
version: 1.0
triggers:
  - "analiza el proyecto para testing"
  - "analiza el proyecto para e2e"
  - "bootstrap e2e testing"
  - "inicializa el agente de testing"
  - "escanea la aplicación para tests"
priority: critical
auto_trigger: on_first_run
---

# Skill: Bootstrap Project

## Purpose
Learn about the frontend project structure, framework, components, and patterns to enable intelligent test generation.

This skill runs automatically on first use or manually when requested.

## When to Use
- First time the agent is used in a project
- When project structure changes significantly
- When user requests re-analysis
- When `.context/` directory doesn't exist or is outdated

## Process

### Phase 1: Initialize Context Directory

**Goal:** Create the context storage structure

**Actions:**
1. Check if `.context/` directory exists
2. If not, create it with initial structure:
   ```
   .context/
   ├── app-structure.json
   ├── components-map.json
   ├── learned-patterns.md
   └── test-history.json
   ```

3. Create initial empty files:

**app-structure.json:**
```json
{
  "initialized": false,
  "project_name": null,
  "framework": null,
  "framework_version": null,
  "build_tool": null,
  "base_path": null,
  "components": {},
  "routes": {},
  "patterns_detected": {},
  "last_scan": null
}
```

**components-map.json:**
```json
{
  "components": {},
  "statistics": {
    "total_components": 0,
    "tested_components": 0,
    "components_with_testids": 0
  }
}
```

**learned-patterns.md:**
```markdown
# Learned Patterns

## Project-Specific Patterns

(Will be populated as tests are created)

## Selector Strategies

(Will be populated based on what works)

## Common Issues

(Will be populated from test failures and fixes)
```

**test-history.json:**
```json
{
  "tests": [],
  "statistics": {
    "total_tests": 0,
    "total_test_cases": 0,
    "total_specs": 0,
    "pass_rate": 0
  }
}
```

---

### Phase 2: Detect Framework and Build Tool

**Goal:** Identify what framework and tools the project uses

**Actions:**

1. **Read package.json** from parent directory (usually `../package.json` or `../../package.json`)

2. **Detect framework** by checking dependencies:
   - React: Check for `"react"` in dependencies
   - Vue: Check for `"vue"` 
   - Angular: Check for `"@angular/core"`
   - Svelte: Check for `"svelte"`
   - Next.js: Check for `"next"`
   - Nuxt: Check for `"nuxt"`

3. **Detect build tool:**
   - Vite: Check for `"vite"` in devDependencies
   - Webpack: Check for `"webpack"`
   - Next.js: Uses its own build system
   - Create React App: Check for `"react-scripts"`

4. **Extract versions** from package.json

5. **Detect TypeScript:** Check for `"typescript"` in devDependencies or `.ts`/`.tsx` files

6. **Update app-structure.json:**
```json
{
  "initialized": true,
  "project_name": "extracted-from-package-json",
  "framework": "react",
  "framework_version": "19.2.0",
  "build_tool": "vite",
  "typescript": true,
  "base_path": "../",
  "last_scan": "2026-03-04T10:30:00Z"
}
```

---

### Phase 3: Scan Component Structure

**Goal:** Map all components in the project

**Actions:**

1. **Find source directory:**
   - Look for `src/`, `app/`, `components/`, `pages/`
   - Common patterns: `../src/`, `../../src/`

2. **Scan for component files** based on framework:
   - React: `*.jsx`, `*.tsx`, `*.js`, `*.ts` in src/
   - Vue: `*.vue`
   - Angular: `*.component.ts`
   - Svelte: `*.svelte`

3. **For each component file found:**
   - Extract component name
   - Note file path
   - Identify if it's a page/route component or reusable component
   - Check for existing `data-testid` attributes
   - Identify interactive elements (buttons, inputs, links, forms)
   - Note any state management (useState, ref, etc.)

4. **Example analysis for React component:**
```typescript
// File: ../src/App.jsx
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        count is {count}
      </button>
    </div>
  )
}
```

**Extract:**
- Component name: `App`
- Type: `functional-component`
- Has state: `yes` (useState)
- Interactive elements: `button` (1)
- Existing test IDs: `none`

5. **Update components-map.json:**
```json
{
  "components": {
    "App": {
      "file": "../src/App.jsx",
      "type": "page",
      "framework_type": "functional-component",
      "has_state": true,
      "state_management": ["useState"],
      "interactive_elements": {
        "buttons": 1,
        "inputs": 0,
        "links": 2,
        "forms": 0
      },
      "existing_testids": [],
      "tested": false,
      "coverage": null,
      "last_analyzed": "2026-03-04T10:30:00Z"
    }
  },
  "statistics": {
    "total_components": 1,
    "tested_components": 0,
    "components_with_testids": 0
  }
}
```

---

### Phase 4: Detect Routing

**Goal:** Understand app navigation structure

**Actions:**

1. **React Router:** Look for `react-router-dom` in package.json
   - Find route definitions (usually in App.jsx or routes.js)
   - Extract paths and components

2. **Next.js:** Check for `pages/` or `app/` directory
   - File-based routing

3. **Vue Router:** Look for `vue-router`
   - Find route definitions

4. **No routing:** Single-page app with no navigation

5. **Update app-structure.json:**
```json
{
  "routes": {
    "/": {
      "component": "App",
      "file": "../src/App.jsx"
    }
  },
  "has_routing": false,
  "routing_library": null
}
```

---

### Phase 5: Detect Patterns and Conventions

**Goal:** Learn project-specific coding patterns

**Actions:**

1. **Naming conventions:**
   - Component files: PascalCase vs kebab-case
   - Component names: Always match file name?
   - Test files: `*.test.js` vs `*.spec.js`

2. **File organization:**
   - Flat structure vs nested folders
   - Co-located tests vs separate test directory
   - Component structure: One component per file?

3. **Styling approach:**
   - CSS Modules: `*.module.css`
   - Styled Components: Check for `styled-components`
   - Tailwind: Check for `tailwindcss`
   - Plain CSS: `*.css` files

4. **State management:**
   - Redux: Check for `redux` or `@reduxjs/toolkit`
   - Context API: Search for `createContext`
   - Zustand/Jotai/Recoil: Check dependencies
   - None: Just local state

5. **API integration:**
   - Axios: Check for `axios`
   - Fetch: Native (check for fetch calls)
   - React Query: Check for `@tanstack/react-query`
   - GraphQL: Check for `graphql` or `@apollo/client`

6. **Update app-structure.json:**
```json
{
  "patterns_detected": {
    "naming_convention": "PascalCase",
    "file_extension": "jsx",
    "component_structure": "functional",
    "styling": "plain-css",
    "state_management": "local-only",
    "api_client": "fetch"
  }
}
```

---

### Phase 6: Generate Summary Report

**Goal:** Inform user about what was learned

**Output:**

```markdown
# Bootstrap Complete!

## Project Detected
- **Name:** my-app
- **Framework:** React v19.2.0
- **Build Tool:** Vite
- **TypeScript:** No

## Components Found
- Total: 1 component
- Pages/Routes: 1
- Reusable Components: 0

### Component Details
- `App.jsx` - Main page component
  - Has state: Yes (useState)
  - Interactive elements: 1 button, 2 links
  - Existing test IDs: None

## Routing
- Single-page app (no routing library)
- Routes: 1 (/)

## Patterns Detected
- Component naming: PascalCase
- File extension: .jsx
- Component type: Functional components
- Styling: Plain CSS
- State management: Local state only

## Next Steps
1. Create test specifications in `test-specs/` directory
2. Use the template: `test-specs/_template.md`
3. Tell the agent: "Create tests for [feature]"

## Context Saved
All learned information saved to `.context/` directory.
The agent will use this knowledge to generate appropriate tests.
```

---

### Phase 7: Create .gitkeep Files

**Goal:** Ensure empty directories are tracked in git

**Actions:**
1. Create `.gitkeep` in empty directories:
   - `tests/.gitkeep`
   - `page-objects/.gitkeep` (if only base.page.ts exists)
   - `reports/.gitkeep`

---

## Error Handling

### Error: Cannot find package.json
**Action:**
- Search in `../`, `../../`, `../../../`
- If still not found, ask user: "Where is the package.json for your frontend project?"

### Error: No components found
**Action:**
- Ask user: "Where are your component files located?"
- Try alternative paths: `app/`, `components/`, `pages/`, `views/`

### Error: Unknown framework
**Action:**
- Ask user: "What framework is this project using?"
- Proceed with generic analysis

### Error: Permission denied
**Action:**
- Inform user about permission issue
- Suggest running with appropriate permissions

---

## Success Criteria

Bootstrap is successful when:
- ✅ `.context/` directory created
- ✅ Framework detected
- ✅ At least one component found and analyzed
- ✅ `app-structure.json` populated
- ✅ `components-map.json` populated
- ✅ Summary report generated
- ✅ User informed of next steps

---

## Post-Bootstrap

After bootstrap completes:
1. Agent is ready to create tests
2. Context is available for all other skills
3. User can start creating test specifications
4. Agent can intelligently suggest what to test

---

## Re-running Bootstrap

If user requests re-bootstrap:
1. Warn: "This will overwrite existing context. Continue?"
2. If yes, backup old context to `.context/backup-{timestamp}/`
3. Run bootstrap fresh
4. Merge important data from backup (test history, learned patterns)

---

This skill is the foundation for all intelligent test generation by this agent.
