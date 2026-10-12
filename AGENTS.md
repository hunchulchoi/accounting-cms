# Project Rules

## Workflow

- **TDD**: Write a failing test first, then implement until it passes. No implementation without a covering test.
- **Commits**: Commit at every meaningful checkpoint (green test, completed feature slice, working state). Small, scoped commits — never accumulate large uncommitted work.
- **Design**: All UI/design work must follow `DESIGN.md` (Horizon Trust design system). Use its color tokens, typography, spacing, and accessibility rules (WCAG 2.1 AA, 4.5:1 contrast, 44px touch targets, mobile-first).

## Plane Task Tracking

All work is tracked in Plane project `f61e6094-fed2-4a60-bf87-8c87155ca568` (see `PLANE_PROJECT` in `.env`, CLI: `plane`). Modules M01–M06 and their issues are seeded by `scripts/setup-plane-modules-and-issues.py`.

- Before starting work, find/create the matching Plane issue and set it to in-progress; comment when blocked or done.
- Keep issue states accurate — they are the shared board for all agents.
- Organize project docs (design, architecture, plans) as Plane pages; keep them in sync with `docs/` and `DESIGN.md`.
- New scope discovered mid-task → create an issue rather than silently absorbing it.

## Parallel Development

Multiple agents (Codex, Cursor, AGY, Devin) work in this repo concurrently.

- Scope changes narrowly; do not touch files outside your task.
- Before editing a file, check `git status` / `git diff` for other agents' uncommitted work — never overwrite it.
- Commit your own checkpoints promptly so others see your progress.
- Commit only files you changed; use explicit `git add <paths>`, not `git add -A`.
