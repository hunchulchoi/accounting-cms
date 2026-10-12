# Project Rules

## Workflow

- **TDD**: Write a failing test first, then implement until it passes. No implementation without a covering test.
- **Commits**: Commit at every meaningful checkpoint (green test, completed feature slice, working state). Small, scoped commits — never accumulate large uncommitted work.
- **Design**: All UI/design work must follow `DESIGN.md` (Horizon Trust design system). Use its color tokens, typography, spacing, and accessibility rules (WCAG 2.1 AA, 4.5:1 contrast, 44px touch targets, mobile-first).

## Parallel Development

Multiple agents (Codex, Cursor, AGY, Devin) work in this repo concurrently.

- Scope changes narrowly; do not touch files outside your task.
- Before editing a file, check `git status` / `git diff` for other agents' uncommitted work — never overwrite it.
- Commit your own checkpoints promptly so others see your progress.
- Commit only files you changed; use explicit `git add <paths>`, not `git add -A`.
