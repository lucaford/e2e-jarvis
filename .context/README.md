# Project Context

This directory contains **project-specific knowledge** that the agent learns about YOUR project.

## What's Stored Here

### app-structure.json
- Framework detected (React, Vue, etc.)
- Build tool (Vite, Webpack, etc.)
- Project structure
- Routes
- Coding patterns detected

### components-map.json
- All components found in your project
- Which have been tested
- Which have data-testid attributes
- Coverage statistics

### learned-patterns.md
- Patterns that work well in your project
- Selector strategies that succeed
- Component-specific quirks
- Performance insights

### test-history.json
- All tests created
- Execution history
- Pass/fail rates
- Performance metrics

## How It's Created

1. **Bootstrap** (first run): Agent scans your project
2. **Test Creation**: Updates with each test generated
3. **Test Execution**: Tracks results and performance
4. **Learning**: Notes what works and what doesn't

## Should You Commit This?

### Option A: Commit to Git (Recommended)
**Pros:**
- Team shares agent knowledge
- Consistent behavior across developers
- Faster onboarding for new team members
- Preserves learned patterns

**Cons:**
- Occasional merge conflicts
- File changes with each test run

### Option B: Gitignore
**Pros:**
- No merge conflicts
- Personal learning per developer

**Cons:**
- Each dev re-learns independently
- No shared insights

### Our Recommendation:
Commit `.context/` to git. The benefits of shared knowledge outweigh the minor inconvenience of merge conflicts.

## When to Reset

Reset context if:
- Project structure changes dramatically
- Switching to different framework
- Context becomes corrupted
- Want fresh analysis

To reset:
```bash
rm -rf .context/
# Then tell agent: "Analiza el proyecto"
```

## Privacy Note

This context is LOCAL to your project. It contains:
- File paths
- Component names
- Test results

It does NOT contain:
- Source code
- Secrets
- API keys
- User data

Safe to commit to your repository.

---

This is the agent's "memory" of your specific project.
