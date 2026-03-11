# Copy System

`content/site-copy.ts` and `content/portfolio.ts` are the editorial source of truth for this project.

## Rules

1. Add or update page copy in `content/site-copy.ts` or `content/portfolio.ts` before changing page components.
2. Do not hardcode marketing copy in route files when it belongs to brand, page, or section content.
3. Keep UI-only labels hardcoded only when they are generic chrome, such as `"Menu"` or `"Back"`.
4. Treat claims as editorial commitments. Do not add metrics, client counts, turnaround times, or guarantees unless they are verified.
5. Prefer additive structure over ad hoc strings. If a new section appears more than once, extend the content schema rather than embedding new text shapes in components.
6. Default to less copy. If a section can make the point in one sentence, do not write three.
7. Lead with proof before explanation. Portfolio evidence should carry more weight than descriptive marketing language.

## Current Coverage

- `/`
- `/services`
- `/engine`
- `/engine/[slug]`
- `/alliance`
- `/initiate`
- Shared navigation, footer copy, titles, descriptions, and core CTAs
- Portfolio showcase copy, screenshots, project facts, and case-study structure

## Writing Guardrails

- Professional tone
- Clear over clever
- Specific over inflated
- Technical, but readable to commercial stakeholders
- No invented proof points
- No filler sections that explain obvious UI
- No decorative product language or agency theatre

## Development Workflow

1. Approve copy changes in `content/site-copy.ts`.
2. Map new or revised fields into route components.
3. Reuse existing content structures when possible.
4. Add new structures only when the content cannot fit the current schema cleanly.
