# E2E Testing Knowledge Base

This directory contains the **portable knowledge base** that the agent uses across all projects.

## Contents

### Core Philosophy
- **testing-philosophy.md** - Core principles and best practices for E2E testing
- **patterns.md** - Code patterns, antipatterns, and examples
- **selector-strategy.md** - How to choose and use selectors

### Examples
- **examples/good-test-example.spec.ts** - Exemplary test showing best practices
- **examples/page-object-template.ts** - Template for creating Page Objects

## Purpose

This knowledge is:
- **Portable:** Works across any project
- **Universal:** Framework-agnostic principles
- **Educational:** Guides the agent's decisions
- **Reference:** Examples to follow

## Difference from `.context/`

| knowledge/ | .context/ |
|------------|-----------|
| General principles | Project-specific learnings |
| Universal patterns | Your project's structure |
| Portable across projects | Specific to one project |
| Rarely changes | Updates as you test |
| Framework-agnostic | Framework-specific |

## When Agent Uses This

The agent consults this knowledge when:
- Creating new tests
- Deciding on selector strategies
- Structuring Page Objects
- Writing assertions
- Handling errors
- Making recommendations

## Customization

You can customize these files to match your team's preferences:
- Coding standards
- Naming conventions
- Preferred patterns
- Organizational structure

Just edit the markdown files. The agent will follow your guidelines.

## Learning Loop

As the agent creates tests, it:
1. Follows principles from `knowledge/`
2. Learns project specifics into `.context/`
3. Applies both to generate better tests
4. Updates `.context/learned-patterns.md` with what works

---

This is the agent's "textbook" - general knowledge it applies to any project.
