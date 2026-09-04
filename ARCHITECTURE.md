# ARCHITECTURE — fyalcin.github.io (current state)

## What this is

Single-page personal portfolio for Firat Yalcin (computational physicist /
backend developer), deployed to GitHub Pages at https://fyalcin.github.io.
Vite + React, content hardcoded in components, no CMS, no backend.

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Bundler/dev server | Vite 8 (`@vitejs/plugin-react-swc`) | SWC transform, no Jest — no `tsconfig`/TS |
| UI | React 19, plain JSX | StrictMode on |
| Icons | lucide-react | |
| Tests | Vitest 4 + @testing-library/react 16 + jsdom | config lives in `vite.config.js` `test` block; setup in `src/test-setup.js` |
| Styling | single `src/index.css` | light riso-print aesthetic (own spin on omp.sh's structure): warm paper bg with 2px checkerboard grain (`conic-gradient`), ink text, magenta ink accent, hairline rules (ink @ 10/17%), Geist + JetBrains Mono; the hero terminal card is the page's only dark object — no Tailwind |
| Lint | ESLint 10 flat config | `eslint.config.js`; react-hooks + react-refresh plugins |

## Topology / data flow

```
index.html  (meta tags, og tags, dark color-scheme, #root)
  └─ src/main.jsx         StrictMode + createRoot
       └─ src/App.jsx     scroll-spy (IntersectionObserver over section[id],
                          rootMargin -35%/-55%) → activeSection state
            ├─ Sidebar    sticky left rail (mono nav, indices 00–04, active
            │             = accent + left bar); collapses to top bar <960px
            ├─ main-content (in DOM order = page order)
            │   ├─ Hero          (section#home) — display headline with
            │   │    per-line colors (fg/dim/accent), terminal-style contact
            │   │    box (~/contact, $ echo <email>, copy button), and
            │   │    CellularCanvas background art
            │   ├─ About          (section#about)
            │   ├─ Projects       (section#projects)
            │   ├─ Publications   (section#publications)
            │   ├─ Experience     (section#experience)
            │   └─ site-footer (mono, brand left / note right)
            └─ back-to-top button (fixed, hairline square, smooth scroll)
```

- **CellularCanvas.jsx**: dependency-free canvas effect behind the hero —
  a **cyclic cellular automaton** (14 states, threshold 1, Chebyshev radius
  2, ~12 ticks/s, 3px cells) rendered as a calm, churning riso-confetti
  texture via a cyclic 6-anchor palette (paper → sand → ink → plum →
  magenta → rose → paper). In this regime ("some neighbor excited" is
  almost always true) the field advances in lockstep and never forms
  distinct spirals — chosen deliberately after a live A/B against the
  canonical R=1 spiral-maze recipe (correct dynamics, but too loud for
  the page; both regimes are in git history, and the og script's env
  knobs can preview either). Grid seeds concentric target waves for
  large-scale structure; warms up 70 ticks before first paint (300 under
  `prefers-reduced-motion`, which also disables the animation loop). Only
  cells below the drifting diagonal line paint (Bayer-jittered ragged
  edge); above it the paper stays clean. Pauses entirely when the canvas
  scrolls offscreen (IntersectionObserver), resumes + repaints on
  re-entry. Transparent background, DPR capped at 2, resize re-inits the
  grid (ResizeObserver with window-resize fallback), bails out early when
  `getContext` is unavailable (jsdom). Palette anchors are hardcoded —
  keep them in harmony with `--accent` if the accent ever changes.
- **og-image.png** (`public/`, ~26KB) is generated, not hand-made:
  `scripts/generate-og-image.mjs` (`npm run og`) runs the **same rule** as
  the live canvas (R=2, T=1, seeds, churn regime) for 300 ticks — the
  same texture the hero shows. Zero-dep PNG encoder (node:zlib + CRC32),
  deterministic seed. Env knobs (`OG_CELL/OG_THRESHOLD/OG_RADIUS/
  OG_PAPER_MIX/OG_TICKS/OG_SEED/OG_OUT`) exist for previewing regimes —
  e.g. the R=1 spiral maze. `index.html` references the PNG for
  og/twitter plus JSON-LD `Person` and a canonical URL. Rerun
  `npm run og` if the palette or composition changes.
- All copy/data (projects, papers, jobs) is inline in the component files.
  Edit the array in the component to change content — there is no data layer.
- Hero's contact box: the "command" is a `mailto:` link; the copy button
  uses `navigator.clipboard` (guarded) and flips to `copied ✓` for 2s.
- Section ids are load-bearing: `Sidebar.jsx` nav hrefs and App's observer
  target `section[id]`; keep ids in sync when adding a section.
- `App.jsx` also tracks "Back to top" button and footer year.

## Commands

| Purpose | Command |
|---|---|
| Dev server | `npm run dev` |
| Lint only | `npm run lint` |
| Tests (one shot) | `npm run test` (`vitest run`; watch mode: `npx vitest`) |
| Verify (lint + tests + build) | `npm run lint && npm run test && npm run build` |
| Serve production build locally | `npm run preview` |
| Regenerate og-image.png | `npm run og` (rerun after palette/rule changes) |

The test suite (`src/__tests__/app.test.jsx`, 7 tests) renders the full App
in jsdom and asserts the invariants that lint/build cannot catch:

- every in-page `a[href^="#"]` target exists as a `section[id]` (catches
  Sidebar/Hero vs section id drift)
- every nav entry resolves to a section; nav has exactly 5 links
- content shapes: 2 project items, 3 publication items, 6 timeline items,
  4 skill items
- external URLs are well-formed; `github.com` links are under `/fyalcin/`
- back-to-top button calls `window.scrollTo({top: 0, behavior: 'smooth'})`

Gotcha: Vitest runs with `globals: false`, so RTL's automatic cleanup does
not register itself — tests must call `cleanup()` in an explicit
`afterEach` (already done in `app.test.jsx`). `src/test-setup.js` stubs
`IntersectionObserver` and `window.scrollTo`, which jsdom lacks.

The pre-commit hook (`scripts/hooks/pre-commit`, installed in
`.git/hooks/`) runs exactly the verify command.

## Deployment

`.github/workflows/deploy.yml` — on push to `main`/`master` (or manual
dispatch): `npm ci` → `npm run lint` → `npm run test` → `npm run build` →
upload `dist/` → `actions/deploy-pages@v4`. GitHub Pages serves from the
Actions deployment (artifact), not from a branch. Node 20 in CI. Concurrency
group `pages` cancels in-progress runs.

## Conventions

- Components: arrow-function `const X = () => …`, default export at bottom,
  one component per file in `src/components/`.
- Content arrays inline at the top of the component; tags as string arrays.
- Semicolon + single-quote style in components; `main.jsx` and
  `vite.config.js` use the scaffold's no-semicolon style (harmless
  inconsistency, linter passes).
- Visual tokens via CSS variables in `:root` (`src/index.css`); add new
  tokens there, don't hardcode hex in components (DitherCanvas palette
  constants are the one sanctioned exception).
- Mono-uppercase micro-typography (kickers, dates, tags) is the house style;
  use `.mono-kicker` or the mono class patterns rather than one-off styles.
- `github-links.md` is a scratch list of the author's GitHub repos
  (tribosurf, surfflow, polflow); only surfflow + polflow currently appear in
  Projects.

## Known issues / open questions

- `npm audit` reports 2 vulnerabilities (1 moderate, 1 high) in the dev
  dependency tree as of 2026-09-04; not blocking deploys, worth a
  `npm audit fix` pass.
- Vite 8 emits a warning during test runs recommending `@vitejs/plugin-react`
  over `@vitejs/plugin-react-swc` (rolldown migration notice); harmless,
  cosmetic.
- No 404.html for GitHub Pages; SPA is single-route so low priority.
- og:image is not set in `index.html` meta tags.
