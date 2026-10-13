# Task 11 Report: People, Search, Header/Footer polish + final gate

## Status

**Complete** — full redesign gate suite green; committed.

## Changes

| Area | Change |
|------|--------|
| `people/page.tsx` | `PageIntro` + unified sub-page padding `py-16 sm:py-20` |
| `search/page.tsx` | `PageIntro` + same padding (+ `lg:px-10`) |
| `PeopleGrid.tsx` | Card hover `duration-300` + spring cubic-bezier (filter logic unchanged) |
| `SiteHeader.tsx` | Desktop/mobile CTA → `btn-cta`; GNB links `duration-200` |
| `SiteFooter.tsx` | Footer nav links `duration-200` on hover |
| `padding-refinement.test.ts` | Single `subPagePaddingRegex` for about/people/contact/services/insights/search |
| `redesign-inner.test.ts` | PageIntro (people/search) + header `btn-cta` assertions |

## Out of scope (honored)

- No edits to `DemoLoginModal`, `cms/`, or routes/API.

## Tests (Step 4)

```bash
cd web && node --experimental-strip-types --test \
  tests/redesign-shared.test.ts \
  tests/redesign-home.test.ts \
  tests/redesign-inner.test.ts \
  tests/homepage-design.test.ts \
  tests/homepage-image.test.ts \
  tests/stats-animation.test.ts \
  tests/padding-refinement.test.ts \
  tests/nav.test.ts
```

**Result:** 21/21 pass.

## Concerns

- Mobile drawer nav links still lack `duration-200` (desktop GNB only per brief).
- Search `PageIntro` has title only; optional lead can be added later if copy is provided.

## Commit

Message: `feat(web): finish inner-page intros and chrome polish`

## Final-review fixes

Status: DONE. Tests: 22/22 pass (redesign-shared, redesign-home, redesign-inner, homepage-design, homepage-image, stats-animation, padding-refinement, nav). `tsc --noEmit` clean.

1. `.btn-cta` wrapped in `@layer components` (globals.css) so Tailwind utilities win; added `.btn-cta:disabled { transform: none; }`. Mobile drawer CTA in SiteHeader now `w-full`.
2. ServicesGrid: real bento via href span map (audit `md:col-span-4`, tax/venture `md:col-span-2`, succession `md:col-span-4`); removed `i < 2`; restored Card Flat shadow `shadow-[0_1px_3px_rgba(15,23,42,0.04)]`. Test requires unequal spans, forbids `md:col-span-3`.
3. InsightCard: optional `featured` prop (`lg:flex-row`, image `lg:w-1/2`, sizes `66vw/100vw`, larger title). Used on home LatestInsights featured and insights index (`page === 1`, items[0] only), wrapped in `<ul><li>`. Pages >1 render all items in grid.
4. About values: `sm:grid-cols-2`, first item `sm:col-span-2` (no empty cell with 3 values).
5. Services detail: outer nested `<header>` -> `<div>` (PageIntro keeps its own header).
6. stats-animation test narrowed `/18/` -> `/value:\s*'18'/`.

Tests updated: redesign-shared, redesign-home, redesign-inner, stats-animation.
