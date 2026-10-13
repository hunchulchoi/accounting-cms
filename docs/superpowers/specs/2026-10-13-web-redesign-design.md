# Web Public Site Redesign — Horizon Trust

**Date:** 2026-10-13  
**Scope:** `web/` public site (not CMS)  
**Approach:** B — shared layer first, then page structure  
**Intensity:** Structural redesign (layout patterns), keep DESIGN.md tokens  
**Status:** Approved

## Goals

- Remove generic AI landing patterns (equal card grids, overlay cards, round fake metrics, repeated section headers).
- Keep Horizon Trust identity: `DESIGN.md` colors, Pretendard, navy/accent/gold, WCAG 2.1 AA.
- Improve perceived quality via spacing, typography, motion, and diversified section layouts.
- No route, CMS, or API contract changes.

## Non-Goals

- CMS (`cms/`) UI changes
- Palette or font-stack replacement
- Information architecture / URL changes
- Standalone HTML rewrite (Supanova full-output style)
- Purple/AI-gradient aesthetics

## Constraints

| Constraint | Rule |
|---|---|
| Design system | Follow `DESIGN.md` (Horizon Trust) |
| Containers | Main `1240px`, compact `840px` |
| Accessibility | 4.5:1 contrast, 44px touch targets, `prefers-reduced-motion` |
| Stack | Next.js App Router + existing Tailwind tokens |
| TDD | Behavior changes covered by tests where applicable |
| Parallel agents | Touch only files in this redesign scope; commit scoped paths |

---

## §1 Shared Layer

Unify tone before restructuring pages.

| Item | Change |
|---|---|
| Typography | `word-break: keep-all` on Korean body/headings; force `tabular-nums` / `tnum` on metrics |
| Spacing | Section vertical rhythm `py-16 md:py-24`+; keep DESIGN gutters (`px-5` / `sm:px-8` / `lg:px-10`) |
| CTA interaction | `hover:scale-[1.02]`, `active:scale-[0.98]`, spring easing (`cubic-bezier(0.16, 1, 0.3, 1)`); keep navy/accent colors |
| Page intro | Shared intro block for inner pages: H1 + lead, consistent width/spacing |
| Motion | One scroll-reveal utility; respect `prefers-reduced-motion` |
| Header / Footer | Strengthen link/CTA hover only; keep structure |

**Out of §1:** color token changes, font swap, CMS/API work.

---

## §2 Home Structure

Section order stays: Hero → Services → Stats → Insights → CTA.

| Section | Current | Target |
|---|---|---|
| Hero | Split + caption overlay on image | Remove overlay card. Image as clean visual plane. Copy + CTAs left; brand signal retained |
| Services | 4 equal cards | Bento: Audit + Tax large tiles; Venture + Succession smaller tiles; differentiated hover/depth |
| Stats | Round fake metrics (`20+`, `98%`) | Organic figures: `18` CPA/tax pros, `1,147+` engagements, `4.87/5.0` satisfaction, `Big4` partners; left-aligned asymmetric band |
| Insights | 3 equal cards | Featured first post (wide) + remaining two stacked/side |
| CTA | Centered inset box | Full-bleed navy band; larger CTA with tactile feedback |

Copy: trim clichés only; do not change information architecture.

---

## §3 Inner Pages

| Page | Target |
|---|---|
| About | Keep compact 840. Strengthen greeting split (larger quote). Values: less equal-card feel (asymmetric emphasis). History/location: spacing polish |
| Services index | Zigzag list: alternating left/right rows (domain badge + title + summary + CTA). No new stock images — use domain badge/color accent as visual anchor |
| Services detail | Typography/spacing/CTA alignment only; body structure unchanged |
| People | Keep filter/grid; polish card hover, photo ratio, badges |
| Insights index | Keep filter chips; featured + grid (align with home) |
| Insights detail | Compact 840, keep-all, meta cleanup |
| Contact | Split: form left + contact/info right; stronger CTA contrast |
| Search | Shared page intro + result spacing |

Shared: apply §1 Page intro. No route/data contract changes.

---

## Implementation Order

1. Shared CSS/utilities + CTA button classes + Page intro component  
2. Home sections (Hero → Services → Stats → Insights → CTA)  
3. Inner pages: Services → About → Contact → Insights → People → Search  
4. Header/Footer hover polish (if not done in step 1)  
5. Visual/a11y pass + tests green  

## Success Criteria

- [ ] No 4-equal-card services grid on home  
- [ ] No hero image overlay card  
- [ ] Stats use non-round organic figures + tabular nums  
- [ ] Adjacent home sections use distinct layout patterns  
- [ ] Inner pages share one intro rhythm  
- [ ] DESIGN.md tokens only (no new brand colors)  
- [ ] Keyboard + reduced-motion still work  
- [ ] Existing data-fetch / cache tags unchanged  

## Risks

| Risk | Mitigation |
|---|---|
| Scope creep into IA | Stick to layout/visual; no new pages/routes |
| Token drift | Review against DESIGN.md before merge |
| Motion a11y | Gate reveals behind reduced-motion check |
| Parallel agent conflicts | Narrow file sets; commit per slice |

## Approved Decisions

- Scope: public `web/` entire site (not CMS)  
- Intensity: structural redesign  
- Approach: B (shared layer → pages)
