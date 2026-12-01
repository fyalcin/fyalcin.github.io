# CHANGELOG

Rules: append-only. One terse line per logical change (date + what + why).
Failed attempts get logged with their blocking condition. Never rewrite or
reorder existing entries; corrections are new entries.

## 2026-09-04

- fix(cca) v2: reverted hero to the R=2 churning regime (3px cells, seeds,
  warm 70) per user choice — the R=1 spiral maze was correct but too loud;
  churning texture preferred for calm. og generator matched to the same
  regime and gained env preview knobs (OG_RADIUS etc.) used to A/B regimes
  via static renders. Why: user saw real spirals after the R=1 retune but
  found the maze overwhelming on the page.
- fix(cca): retuned live hero to the canonical spiral recipe (radius 2 → 1
  Moore, threshold 1, cell 3px → 4px, dropped target seeds, warm-up 70 →
  400 ticks) — previous T=1/r=2 rule kept noise permanently excited so
  spirals never emerged (user noticed); og generator set to the same rule,
  removing the threshold-3 divergence. Verified spiral-maze frames via
  static og renders. Why: user wanted to actually see spirals.
- polish/a11y: rebranded favicon (was stale Vite-era purple logo), darkened
  --fg-faint to oklch(48%) for WCAG AA microtext, added skip-to-content
  link (#main), back-to-top now reveals only after scrolling past the hero
  (IntersectionObserver), footer gained GitHub/LinkedIn/email links
  (mobile sidebar hides them), font loading moved from CSS @import to
  preconnect+link in index.html. Test invariant widened: in-page hash
  targets checked against all [id] elements, not just sections.
- seo: added canonical URL, og/twitter card tags, and JSON-LD Person;
  og-image.png (1200x630) generated zero-dep by scripts/generate-og-image.mjs
  (`npm run og`) — same CCA family/palette at threshold 3 for clean static
  wave fronts; deterministic seed.
- perf: CellularCanvas pauses ticking/painting while the hero is offscreen
  (IntersectionObserver), resumes on re-entry.
- chore: `npm audit fix` — 2 dev-dep vulnerabilities resolved, 0 remain.
- redesign v3: hero art replaced with a live cyclic cellular automaton
  (CellularCanvas.jsx, renamed from DitherCanvas.jsx) — 14-state spiral
  waves rendered in the riso palette below the drifting diagonal line;
  seeded target waves + warm-up ticks so spirals are organized at first
  paint. Why: user asked for a cyclic CA animation in place of the halftone
  sweep.
- redesign v2: pivoted to the user's own spin — light riso-print theme
  (warm paper bg + dark grain checkerboard, ink text, magenta ink accent,
  teal-ink secondary), DitherCanvas reworked to transparent-bg halftone ink
  sweep, terminal card now the page's single dark object (print-screenshot
  look, offset hard shadow), theme-color/color-scheme light. Why: first
  pass replicated omp.sh's dark theme too closely; user wanted light +
  differentiation.
- redesign: full visual reskin to dark terminal aesthetic inspired by
  omp.sh (researched their public CSS; own implementation, no copied code):
  pure-black bg with 2px checkerboard grain, Geist + JetBrains Mono,
  magenta accent, hairline rules, mono-uppercase kickers; sidebar → sticky
  numbered rail; hero → display headline with per-line colors +
  terminal-style contact box (mailto + clipboard copy) + new DitherCanvas
  (Bayer-dithered gradient sweep, reduced-motion aware); index.html fonts
  + theme-color. Why: user asked for the omp.sh look with own colors.
- test: added Vitest 4 + @testing-library/react suite (`src/__tests__/app.test.jsx`,
  7 tests) asserting nav↔section-id sync, in-page anchor validity, content
  shapes, external URL/GitHub ownership, back-to-top click; `npm run test`
  script, pre-commit hook and CI now run lint+test+build. Why: lint+build
  could not catch broken section-id contracts or malformed content links.
- test fix: explicit `afterEach(cleanup)` needed because Vitest runs with
  `globals: false`, so RTL auto-cleanup never registered (initial run
  accumulated DOM across tests and failed 4/7).
- bootstrap: added persistence layer (STATUS.md, ARCHITECTURE.md, this
  changelog, sessions_history/, HANDOFF_PROMPT.md, pre-commit hook running
  `npm run lint && npm run build`); filled AGENTS.md placeholders. Why:
  durable cross-session state per AGENTS.md protocol.
- bootstrap: ran `npm install` (deps were missing in the clone). Lint + build
  green. Why: verification requires the toolchain.

## 16.11.2026

- redesign: replaced the runtime entry point with a minimalist academic HTML/CSS page, matching favicon and decorative lattice; preserved the previous React implementation and its tests for review. Biography, publications and software credits checked against the approved career record.
- test: added three checks for the static entry point; the first run failed because Vitest rewrites import.meta.url to an HTTP URL in jsdom, fixed by resolving source paths from the test working directory. Lint, all ten tests and the static production build pass.
- preview: served dist/ at http://100.74.102.40:8096/ with a transient systemd user service; verified HTTP, seven viewport widths, navigation and keyboard access without JavaScript. Public GitHub Pages unchanged; awaiting design review.

- simplify: Fırat requested a much simpler page like one made by someone learning HTML; replaced the styled layout with a single self-contained HTML file using default typography, headings, lists and standard links, and a few inline spacing rules. Removed the separate stylesheet and adjusted static-page checks for the simpler markup.
- verification: the shorter contact section exposed an arbitrary minimum-length assertion; replaced it with a section-heading check. Lint, all ten tests and build pass; Chrome confirmed the revised single-file page at 320, 390 and 1440px without JavaScript, external styles or overflow.

## 18.11.2026

- versions: after approval of the basic HTML direction, added Classic, Blue, Paper and Sidebar alternatives with shared content, inline styles, a comparison page and links between versions; kept the approved root page unchanged. Build regenerates the variants without new dependencies.
- verification: the generator initially failed lint because this repository does not declare URL as a Node global; fixed with an explicit node:url import. Lint, all ten existing tests and build pass.
- preview: verified the comparison gallery and four variants over Tailscale at five viewport widths with JavaScript disabled; identical main content, no overflow/browser errors, all comparison links HTTP 200 and keyboard navigation working. Desktop and mobile screenshots inspected.

## 1 December 2026

- publish: selected Classic as requested; adopted its spacing and keyboard focus styles in the root HTML, removed comparison navigation from the final page and updated the footer date. Production now emits only index.html; comparisons and old artwork are excluded and retained locally.
- verification: lint, ten tests and production build pass; Chrome checked desktop/phone widths with scripts disabled. The dedicated profile connection was unavailable, so isolated headless Chrome supplied final layout checks. No dependency changes.
- deployed: release e683902 passed GitHub Actions run 46610864271; https://fyalcin.github.io/ returns the verified Classic HTML byte-for-byte with HTTP 200, while /versions/ returns 404. Publication complete.
- closeout: recorded session end with the Classic release verified, no pending release work, and the earlier unused favicon change preserved unstaged.
