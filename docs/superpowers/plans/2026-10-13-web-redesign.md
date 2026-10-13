# Web Public Site Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure the Horizon Trust public `web/` site to remove generic AI layout patterns while keeping DESIGN.md tokens, routes, and CMS contracts.

**Architecture:** Approach B — ship shared typography/spacing/CTA/PageIntro utilities first, then restructure home sections (bento, asymmetric stats, featured insights, full-bleed CTA), then cascade layout upgrades to inner pages. Existing `node:test` source-contract tests in `web/tests/` are the regression gate; update contracts as layouts change.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4 (`@theme` tokens in `globals.css`), TypeScript, `node:test` file-contract tests.

**Spec:** `docs/superpowers/specs/2026-10-13-web-redesign-design.md`

## Global Constraints

- DESIGN.md tokens only — no new brand colors, no font-stack swap (Pretendard stays)
- Containers: main `max-w-[1240px]`, compact `max-w-[840px]`; gutters `px-5 sm:px-8 lg:px-10`
- WCAG 2.1 AA, 44px touch targets, honor `prefers-reduced-motion`
- No CMS (`cms/`), route, or Strapi/cache-tag changes
- TDD: update/add failing `node:test` contracts before implementation
- Scope narrowly; `git add` only files you touched; commit per task when user approves commits
- Run tests from `web/`: `node --experimental-strip-types --test tests/<file>.test.ts`

---

## File Map

| File | Responsibility |
|---|---|
| `web/src/app/globals.css` | keep-all, CTA utility classes, generalized scroll-reveal |
| `web/src/components/ui/PageIntro.tsx` | Shared inner-page H1 + lead |
| `web/src/components/landing/Hero.tsx` | Split hero without overlay card |
| `web/src/components/landing/ServicesGrid.tsx` | Bento services |
| `web/src/components/landing/StatsBand.tsx` | Organic metrics + asymmetric band |
| `web/src/components/landing/LatestInsights.tsx` | Featured + stack layout |
| `web/src/components/landing/CtaBanner.tsx` | Full-bleed navy CTA |
| `web/src/components/layout/SiteHeader.tsx` | CTA/link hover polish |
| `web/src/components/layout/SiteFooter.tsx` | Link hover polish |
| `web/src/app/about/page.tsx` | Greeting/values layout |
| `web/src/app/services/page.tsx` | Zigzag service list |
| `web/src/app/services/[slug]/page.tsx` | Intro/CTA spacing alignment |
| `web/src/app/contact/page.tsx` | Form + info split |
| `web/src/app/insights/page.tsx` | Featured + grid |
| `web/src/app/insights/[slug]/page.tsx` | keep-all / meta polish |
| `web/src/app/people/page.tsx` | PageIntro |
| `web/src/components/people/PeopleGrid.tsx` | Card hover polish |
| `web/src/app/search/page.tsx` | PageIntro + spacing |
| `web/tests/padding-refinement.test.ts` | New spacing contracts |
| `web/tests/stats-animation.test.ts` | New metric strings |
| `web/tests/homepage-design.test.ts` | Hero contract updates |
| `web/tests/redesign-shared.test.ts` | New shared-layer contracts |
| `web/tests/redesign-home.test.ts` | New home structure contracts |
| `web/tests/redesign-inner.test.ts` | New inner-page contracts |

---

### Task 1: Shared layer (globals + PageIntro + CTA utilities)

**Files:**
- Modify: `web/src/app/globals.css`
- Create: `web/src/components/ui/PageIntro.tsx`
- Create: `web/tests/redesign-shared.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: none
- Produces: `PageIntro({ title: string; lead?: string; compact?: boolean })`; CSS classes `.btn-cta`, `.btn-cta-secondary`; body `word-break: keep-all`

- [ ] **Step 1: Write failing shared-layer test**

Create `web/tests/redesign-shared.test.ts`:

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const globals = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');
const pageIntroPath = new URL('../src/components/ui/PageIntro.tsx', import.meta.url);

test('globals enforce Korean keep-all and CTA spring interactions', () => {
  assert.match(globals, /word-break:\s*keep-all/);
  assert.match(globals, /\.btn-cta\b/);
  assert.match(globals, /scale\(1\.02\)/);
  assert.match(globals, /scale\(0\.98\)/);
  assert.match(globals, /cubic-bezier\(0\.16,\s*1,\s*0\.3,\s*1\)/);
});

test('PageIntro component exists with title and optional lead', () => {
  assert.equal(existsSync(pageIntroPath), true);
  const src = readFileSync(pageIntroPath, 'utf8');
  assert.match(src, /export function PageIntro/);
  assert.match(src, /title:\s*string/);
  assert.match(src, /lead\?:/);
});
```

- [ ] **Step 2: Run test — expect FAIL**

Run: `cd web && node --experimental-strip-types --test tests/redesign-shared.test.ts`  
Expected: FAIL — missing `keep-all` / `.btn-cta` / `PageIntro.tsx`

- [ ] **Step 3: Implement globals + PageIntro**

Append to `web/src/app/globals.css` (keep existing scroll-reveal rules):

```css
body {
  /* existing rules stay; add: */
  word-break: keep-all;
}

.btn-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 1.75rem;
  border-radius: 10px;
  font-weight: 600;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease;
}
.btn-cta:hover { transform: scale(1.02); }
.btn-cta:active { transform: scale(0.98); }

@media (prefers-reduced-motion: reduce) {
  .btn-cta:hover,
  .btn-cta:active { transform: none; }
}
```

Create `web/src/components/ui/PageIntro.tsx`:

```tsx
type PageIntroProps = {
  title: string;
  lead?: string;
  compact?: boolean;
};

export function PageIntro({ title, lead, compact = false }: PageIntroProps) {
  return (
    <header className={compact ? 'max-w-[840px]' : undefined}>
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
        {title}
      </h1>
      {lead ? (
        <p className="mt-3 max-w-2xl text-base leading-[1.65] text-ink-secondary sm:text-lg">
          {lead}
        </p>
      ) : null}
    </header>
  );
}
```

- [ ] **Step 4: Update padding-refinement contracts for new rhythm**

In `web/tests/padding-refinement.test.ts`, change landing section expectations to `py-16 sm:py-24` (or the exact class strings you implement) and sub-page container to `py-16 sm:py-20` (replace old `py-10 sm:py-12 lg:py-14`). Do not implement page padding yet — only update the test if Task 1 also bumps shared pages; otherwise leave padding test updates for Tasks that touch those files. **For Task 1 only:** assert globals + PageIntro; defer padding file edits to Task 2+ unless you apply PageIntro+padding to one inner page as smoke.

Minimal Task-1 padding choice: leave `padding-refinement.test.ts` untouched until Task 2 (home) and Task 7+ (inner). Document that Task 2 owns home padding assertions.

- [ ] **Step 5: Run shared test — expect PASS**

Run: `cd web && node --experimental-strip-types --test tests/redesign-shared.test.ts`  
Expected: PASS

- [ ] **Step 6: Commit (when user approves)**

```bash
git add web/src/app/globals.css web/src/components/ui/PageIntro.tsx web/tests/redesign-shared.test.ts
git commit -m "$(cat <<'EOF'
feat(web): add shared redesign layer for keep-all, CTA, PageIntro

EOF
)"
```

---

### Task 2: Hero — remove overlay, keep split + brand

**Files:**
- Modify: `web/src/components/landing/Hero.tsx`
- Modify: `web/tests/homepage-design.test.ts`
- Modify: `web/tests/padding-refinement.test.ts` (hero padding lines)
- Test: `web/tests/homepage-image.test.ts` (must still pass — image path/alt unchanged)

**Interfaces:**
- Consumes: `.btn-cta` from Task 1
- Produces: Hero without `figcaption` overlay; CTAs use `.btn-cta`

- [ ] **Step 1: Write failing hero redesign assertions**

Update `web/tests/homepage-design.test.ts`:

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');

test('homepage hero pairs message with image plane and no overlay card', () => {
  assert.match(hero, /lg:grid-cols-\[1\.05fr_0\.95fr\]/);
  assert.match(hero, /HORIZON TRUST/);
  assert.match(hero, /업무 영역 보기/);
  assert.match(hero, /btn-cta/);
  assert.doesNotMatch(hero, /<figcaption/);
  assert.doesNotMatch(hero, /ADVISORY, WITH CLARITY/);
});
```

Update hero line in `padding-refinement.test.ts` to match new classes, e.g. `py-16 sm:py-24 lg:py-28` (exact string must match implementation).

- [ ] **Step 2: Run — expect FAIL**

Run: `cd web && node --experimental-strip-types --test tests/homepage-design.test.ts`  
Expected: FAIL on `figcaption` / `btn-cta`

- [ ] **Step 3: Implement Hero**

Rewrite `Hero.tsx` structure:
- Keep navy `bg-primary` section, brand eyebrow `HORIZON TRUST`, H1, lead, two CTAs
- Primary CTA: `className="btn-cta bg-accent text-white hover:bg-accent-hover"`
- Secondary: `className="btn-cta border border-white/30 ..."`
- Image `figure` keeps `/images/hero-advisory.webp` + same alt — **delete** entire `figcaption` block
- Bump section padding to `py-16 sm:py-24 lg:py-28`
- Keep support line under CTAs (can rephrase slightly; keep 감사·세무·재무자문 meaning)

- [ ] **Step 4: Run hero + image tests — expect PASS**

Run: `cd web && node --experimental-strip-types --test tests/homepage-design.test.ts tests/homepage-image.test.ts`  
Expected: PASS

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/components/landing/Hero.tsx web/tests/homepage-design.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): simplify homepage hero without image overlay

EOF
)"
```

---

### Task 3: ServicesGrid — bento

**Files:**
- Modify: `web/src/components/landing/ServicesGrid.tsx`
- Create/Modify: `web/tests/redesign-home.test.ts`
- Modify: `web/tests/padding-refinement.test.ts` (services padding line)

**Interfaces:**
- Consumes: `serviceLinks` from `@/lib/nav`
- Produces: Bento layout — audit+tax span larger cells; venture+succession smaller

- [ ] **Step 1: Write failing bento test**

In `web/tests/redesign-home.test.ts`:

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const services = readFileSync(
  new URL('../src/components/landing/ServicesGrid.tsx', import.meta.url),
  'utf8',
);

test('home services use bento layout not equal 4-column grid', () => {
  assert.doesNotMatch(services, /lg:grid-cols-4/);
  assert.match(services, /md:grid-cols-6|lg:grid-cols-6|grid-cols-12/);
  assert.match(services, /md:col-span-3|lg:col-span-3|col-span-3|col-span-6/);
  assert.match(services, /py-16/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement bento**

Replace equal `lg:grid-cols-4` with a 6-column bento:
- audit + tax: `md:col-span-3` (half width each on md+), min-height larger
- venture + succession: `md:col-span-3` but shorter, or `md:col-span-3` in second row with different visual weight (border/gold accent on one)
- Section padding `py-16 sm:py-24`
- Keep links to same `serviceLinks` hrefs and DESCRIPTIONS map

Example grid skeleton:

```tsx
<ul className="mt-10 grid gap-4 md:grid-cols-6">
  {serviceLinks.map((service, i) => {
    const wide = i < 2; // audit, tax
    return (
      <li key={service.href} className={wide ? 'md:col-span-3' : 'md:col-span-3'}>
        <Link
          href={service.href}
          className={`group flex h-full flex-col rounded-2xl border border-border-sub bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-border-main hover:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] ${
            wide ? 'min-h-[220px] md:p-8' : 'min-h-[160px]'
          }`}
        >
          {/* title, description, 자세히 보기 */}
        </Link>
      </li>
    );
  })}
</ul>
```

Differentiate weight: first two tiles `bg-surface`, last two `bg-surface-alt` or gold-soft left border.

- [ ] **Step 4: Run — expect PASS** + update padding-refinement services assertion

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/components/landing/ServicesGrid.tsx web/tests/redesign-home.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): replace home services equal grid with bento

EOF
)"
```

---

### Task 4: StatsBand — organic metrics + asymmetric layout

**Files:**
- Modify: `web/src/components/landing/StatsBand.tsx`
- Modify: `web/tests/stats-animation.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: existing IntersectionObserver reveal + globals `[data-stat]` rules
- Produces: STATS values `18`, `1,147+`, `4.87/5.0`, `Big4`; left-aligned band

- [ ] **Step 1: Update failing stats test**

Replace metric assertions in `web/tests/stats-animation.test.ts`:

```ts
assert.match(statsBand, /18/);
assert.match(statsBand, /1,147\+/);
assert.match(statsBand, /4\.87\/5\.0/);
assert.match(statsBand, /Big4/);
assert.doesNotMatch(statsBand, /20\+/);
assert.doesNotMatch(statsBand, /98%/);
assert.match(statsBand, /text-left|items-start/);
assert.match(statsBand, /tabular-nums|tnum/);
```

Keep IntersectionObserver + reduced-motion assertions.

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**

```ts
const STATS = [
  { value: '18', label: '공인회계사·세무사' },
  { value: '1,147+', label: '누적 자문·감사 실적' },
  { value: '4.87/5.0', label: '고객 만족도' },
  { value: 'Big4', label: '대형법인 출신 파트너' },
] as const;
```

Layout: remove `text-center`; use `text-left` on each cell; `dd` gets `tabular-nums`; padding align with `py-12 sm:py-16`.

- [ ] **Step 4: Run stats + padding — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/components/landing/StatsBand.tsx web/tests/stats-animation.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): use organic stats and asymmetric proof band

EOF
)"
```

---

### Task 5: LatestInsights — featured + stack

**Files:**
- Modify: `web/src/components/landing/LatestInsights.tsx`
- Modify: `web/tests/redesign-home.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: `fetchLatestInsights(3)`, `InsightCard`
- Produces: first item featured (wide), remaining in side column

- [ ] **Step 1: Add failing test**

```ts
const insights = readFileSync(
  new URL('../src/components/landing/LatestInsights.tsx', import.meta.url),
  'utf8',
);

test('home insights use featured plus stack layout', () => {
  assert.doesNotMatch(insights, /lg:grid-cols-3/);
  assert.match(insights, /lg:grid-cols-\[1\.4fr_1fr\]|lg:grid-cols-2|md:grid-cols-\[/);
  assert.match(insights, /insights\[0\]|featured|slice\(1\)/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**

```tsx
const [featured, ...rest] = insights;
// grid: featured left, rest stacked right
<ul className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
  <li><InsightCard post={featured} /></li>
  <li className="flex flex-col gap-5">
    {rest.map((post) => (
      <InsightCard key={post.documentId} post={post} />
    ))}
  </li>
</ul>
```

If `insights.length === 1`, render single card full width. Padding `py-16 sm:py-24`.

- [ ] **Step 4: Run — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/components/landing/LatestInsights.tsx web/tests/redesign-home.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): featured layout for homepage insights

EOF
)"
```

---

### Task 6: CtaBanner — full-bleed

**Files:**
- Modify: `web/src/components/landing/CtaBanner.tsx`
- Modify: `web/tests/redesign-home.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: `.btn-cta`, `ctaItem`
- Produces: full-bleed `bg-primary` section (no inset max-width card)

- [ ] **Step 1: Add failing test**

```ts
const cta = readFileSync(
  new URL('../src/components/landing/CtaBanner.tsx', import.meta.url),
  'utf8',
);

test('home CTA is full-bleed navy band with tactile button', () => {
  assert.match(cta, /bg-primary/);
  assert.match(cta, /btn-cta/);
  assert.doesNotMatch(cta, /rounded-3xl bg-primary/);
  assert.match(cta, /px-8|px-10/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**

```tsx
export function CtaBanner() {
  return (
    <section className="bg-primary text-ink-inverse">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            복잡한 세무·회계, 전문가와 바로 상담하세요
          </h2>
          <p className="mt-4 text-base text-ink-inverse/70">
            문의만 남겨주시면 담당 분야 전문가가 직접 연락드립니다.
          </p>
        </div>
        <Link href={ctaItem.href} className="btn-cta bg-accent text-white hover:bg-accent-hover px-8 text-lg">
          {ctaItem.label}하기
        </Link>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run redesign-home + padding — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/components/landing/CtaBanner.tsx web/tests/redesign-home.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): full-bleed homepage CTA band

EOF
)"
```

---

### Task 7: Services index zigzag + detail spacing

**Files:**
- Modify: `web/src/app/services/page.tsx`
- Modify: `web/src/app/services/[slug]/page.tsx`
- Create: `web/tests/redesign-inner.test.ts`
- Modify: `web/tests/padding-refinement.test.ts` (services page padding)

**Interfaces:**
- Consumes: `PageIntro`, `SERVICES`, `DOMAIN_*`
- Produces: zigzag alternating rows on `/services`

- [ ] **Step 1: Write failing inner test**

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const servicesPage = readFileSync(new URL('../src/app/services/page.tsx', import.meta.url), 'utf8');

test('services index uses zigzag rows and PageIntro', () => {
  assert.match(servicesPage, /PageIntro/);
  assert.doesNotMatch(servicesPage, /sm:grid-cols-2/);
  assert.match(servicesPage, /odd:|even:|index % 2|flex-row-reverse/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement zigzag**

```tsx
import { PageIntro } from '@/components/ui/PageIntro';

// replace grid with:
<ul className="mt-10 space-y-5">
  {SERVICES.map((service, index) => (
    <li key={service.slug}>
      <Link
        href={`/services/${service.slug}`}
        className={`group flex flex-col gap-4 rounded-2xl border border-border-sub bg-surface p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8 ${
          index % 2 === 1 ? 'sm:flex-row-reverse' : ''
        } transition-all ...`}
      >
        <span className={`...badge...`}>{DOMAIN_LABELS[service.slug]}</span>
        <div className="flex-1">...</div>
      </Link>
    </li>
  ))}
</ul>
```

Apply `PageIntro` + container `py-16 sm:py-20`. On detail page: wrap title block spacing; CTA link add `btn-cta`.

- [ ] **Step 4: Run — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/app/services/page.tsx web/src/app/services/[slug]/page.tsx web/tests/redesign-inner.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): zigzag services index and aligned detail CTA

EOF
)"
```

---

### Task 8: About page structure

**Files:**
- Modify: `web/src/app/about/page.tsx`
- Modify: `web/tests/redesign-inner.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: `PageIntro`, `ABOUT`, `HistoryTimeline`
- Produces: larger quote greeting; values with asymmetric emphasis (first value `sm:col-span-2` or gold border)

- [ ] **Step 1: Add failing assertions**

```ts
const about = readFileSync(new URL('../src/app/about/page.tsx', import.meta.url), 'utf8');

test('about uses PageIntro and asymmetric values emphasis', () => {
  assert.match(about, /PageIntro/);
  assert.match(about, /text-xl|text-2xl/); // larger quote
  assert.match(about, /col-span|border-l-4|border-gold|sm:col-span-2/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**
- Replace bare `<h1>` with `<PageIntro title="법인 소개" />`
- Greeting body: bump to `text-lg` / `text-xl` quote styling
- Values: first item `sm:col-span-2` OR left gold border on first; keep 3 values content
- Container padding → `py-16 sm:py-20`, keep `max-w-[840px]`

- [ ] **Step 4: Run — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/app/about/page.tsx web/tests/redesign-inner.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): strengthen about greeting and values layout

EOF
)"
```

---

### Task 9: Contact split layout

**Files:**
- Modify: `web/src/app/contact/page.tsx`
- Modify: `web/tests/redesign-inner.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: `PageIntro`, `ContactForm`, `companyInfo`
- Produces: `lg:grid-cols-[1.2fr_0.8fr]` form | info

- [ ] **Step 1: Add failing test**

```ts
const contact = readFileSync(new URL('../src/app/contact/page.tsx', import.meta.url), 'utf8');

test('contact uses split form and info columns', () => {
  assert.match(contact, /PageIntro/);
  assert.match(contact, /lg:grid-cols-/);
  assert.match(contact, /companyInfo\.(tel|email)/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**
- Widen page shell to `max-w-[1240px]` for split (form still readable)
- Left: form card; Right: tel/email/address cards stacked
- Submit button in `ContactForm` — if classes are local, add `btn-cta` there too (`web/src/components/contact/ContactForm.tsx`)

- [ ] **Step 4: Run — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/app/contact/page.tsx web/src/components/contact/ContactForm.tsx web/tests/redesign-inner.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): split contact page into form and info columns

EOF
)"
```

---

### Task 10: Insights index featured + detail polish

**Files:**
- Modify: `web/src/app/insights/page.tsx`
- Modify: `web/src/app/insights/[slug]/page.tsx`
- Modify: `web/tests/redesign-inner.test.ts`
- Modify: `web/tests/padding-refinement.test.ts`

**Interfaces:**
- Consumes: `PageIntro`, `InsightCard`, `fetchInsights`
- Produces: when `items.length > 0`, first card featured full-width row, rest `lg:grid-cols-3`

- [ ] **Step 1: Add failing test**

```ts
const insightsPage = readFileSync(new URL('../src/app/insights/page.tsx', import.meta.url), 'utf8');
const insightDetail = readFileSync(new URL('../src/app/insights/[slug]/page.tsx', import.meta.url), 'utf8');

test('insights index features first item then grid', () => {
  assert.match(insightsPage, /PageIntro/);
  assert.match(insightsPage, /slice\(1\)|featured|items\[0\]/);
});

test('insight detail keeps compact reading width', () => {
  assert.match(insightDetail, /max-w-\[840px\]/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**
- PageIntro + padding bump
- Render `items[0]` in a wide row; `items.slice(1)` in 3-col grid
- Detail: ensure `word-break` inherited; tighten meta spacing only

- [ ] **Step 4: Run — expect PASS**

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/app/insights/page.tsx web/src/app/insights/[slug]/page.tsx web/tests/redesign-inner.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): featured insight row on listing page

EOF
)"
```

---

### Task 11: People, Search, Header/Footer polish + final gate

**Files:**
- Modify: `web/src/app/people/page.tsx`
- Modify: `web/src/components/people/PeopleGrid.tsx`
- Modify: `web/src/app/search/page.tsx`
- Modify: `web/src/components/layout/SiteHeader.tsx`
- Modify: `web/src/components/layout/SiteFooter.tsx`
- Modify: `web/tests/redesign-inner.test.ts`
- Modify: `web/tests/padding-refinement.test.ts` (people/insights/contact/about all on new padding)

**Interfaces:**
- Consumes: `PageIntro`, `.btn-cta`
- Produces: consistent intros; header CTA uses `.btn-cta`; people cards keep filter API

- [ ] **Step 1: Add failing tests**

```ts
const people = readFileSync(new URL('../src/app/people/page.tsx', import.meta.url), 'utf8');
const search = readFileSync(new URL('../src/app/search/page.tsx', import.meta.url), 'utf8');
const header = readFileSync(new URL('../src/components/layout/SiteHeader.tsx', import.meta.url), 'utf8');

test('people and search use PageIntro', () => {
  assert.match(people, /PageIntro/);
  assert.match(search, /PageIntro/);
});

test('header CTA uses shared btn-cta class', () => {
  assert.match(header, /btn-cta/);
});
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**
- People/Search: PageIntro + padding
- PeopleGrid: strengthen card hover (`duration-300`, spring easing); no filter logic change
- Header/Footer: CTA → `btn-cta bg-accent ...`; nav links `transition-colors duration-200`
- Finish `padding-refinement.test.ts` so all sub-pages match `px-5 py-16 sm:px-8 sm:py-20 lg:px-10`

- [ ] **Step 4: Full redesign test suite**

Run:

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

Expected: all PASS

- [ ] **Step 5: Commit (when user approves)**

```bash
git add web/src/app/people/page.tsx web/src/components/people/PeopleGrid.tsx web/src/app/search/page.tsx web/src/components/layout/SiteHeader.tsx web/src/components/layout/SiteFooter.tsx web/tests/redesign-inner.test.ts web/tests/padding-refinement.test.ts
git commit -m "$(cat <<'EOF'
feat(web): finish inner-page intros and chrome polish

EOF
)"
```

---

## Spec Coverage Check

| Spec requirement | Task |
|---|---|
| keep-all + tabular nums | 1, 4 |
| Section spacing rhythm | 2–11 + padding tests |
| CTA spring interactions | 1, 2, 6, 9, 11 |
| PageIntro | 1, 7–11 |
| Hero no overlay | 2 |
| Services bento | 3 |
| Organic stats | 4 |
| Insights featured (home) | 5 |
| Full-bleed CTA | 6 |
| Services zigzag | 7 |
| About emphasis | 8 |
| Contact split | 9 |
| Insights featured (index) | 10 |
| People/Search/Header/Footer | 11 |
| No CMS/route/API changes | All (file map excludes cms/) |

## Placeholder Scan

None intentional. Services bento row weights and exact Tailwind class strings may be adjusted during implementation as long as tests' structural assertions (`doesNotMatch` equal grids, `PageIntro`, metric strings) stay green.
