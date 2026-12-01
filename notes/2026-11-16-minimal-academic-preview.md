# Minimal academic website preview

16.11.2026 — `firat-Precision-T1700` (Dell).

## Request and implemented version

Fırat requested a minimalist but stylish scientist's personal HTML page to
replace the React portfolio, with a private preview on this host's Tailscale IP.
The version is built and available at http://100.74.102.40:8096/.
The November versions were initially private previews; see the publication decision below.

The first preview used a styled academic layout. Fırat asked for a much simpler
version: a personal page like one made by someone learning HTML. The current
page is one self-contained HTML file with browser-default text, blue links,
headings and lists. A few inline rules set readable width, margins and line
spacing. It contains research, all three papers, surfflow/polflow, background
and contact. The illustration, navigation, slogan and separate stylesheet were
removed. The old React code and tests remain for the review period.

## Verified facts and sources

Checked 16.11.2026:

- `../career-hub/career/cv/career_record.yaml`: PhD remains ongoing; software
  ownership and collaborator credits; paper titles, DOI and publication details.
- Existing `src/components/`: original public contact email and profile links.
- `../docs/dell-services.md`, `tailscale ip -4`: Dell address 100.74.102.40.
- Toolchain installed from the existing lockfile: Node 26.12.1, Vite 8.1.5,
  Vitest 4.1.11. No dependency versions were changed.
- `npm run lint && npm run test && npm run build`: passed, 10 tests.
- Chrome at 320, 390, 600, 601, 768, 1024 and 1440px, JavaScript disabled:
  no overflow/errors; section links and keyboard skip link work. Desktop/mobile
  screenshots inspected; print output generated.
- HTTP 200 for the page and CSS at the Tailscale address. A transient systemd
  user service serves only the build output and survives this agent session.

## Review and next steps

Fırat selected Classic and requested publication on 1 December 2026.
The other alternatives are retained as local references.
Potential removal of the old implementation/dependencies is deferred until
acceptance; original tests stay enabled meanwhile.

Inspect the preview with `systemctl --user status fyalcin-preview`.
Stop after review with `systemctl --user stop fyalcin-preview`.
The transient service does not return automatically after a reboot.

## Simplified revision checks

16.11.2026: lint, all ten tests and build passed after simplification. Checked
320, 390 and 1440px in installed Chrome with JavaScript disabled; no overflow
or browser errors. The same Tailscale preview now serves this simpler version.

## Four alternatives — 18.11.2026

Fırat approved the basic HTML page and asked for 3–4 similar versions, some a
little fancier. Kept the approved root page unchanged and added a comparison
at http://100.74.102.40:8096/versions/ with Classic, Blue, Paper and Sidebar.
All four use the same approved content and links. Sidebar stacks on phones.
Each is self-contained HTML/CSS and works without JavaScript or external fonts.
A small comparison navigation bar makes switching between versions possible.

The generator `scripts/generate-variants.mjs` uses the accepted root page as
content source and writes `public/versions/`. The normal build regenerates
these pages. No dependencies added and no public deployment performed.
Choice of a final version is pending; no preference has been inferred.

Verification on 18.11.2026: lint, ten tests and build passed. Chrome checked
all five pages at 320, 390, 700, 768 and 1440px with JavaScript disabled.
Variant content matched the approved root page exactly; no overflow or browser
errors. All comparison links returned HTTP 200, version switching and keyboard
navigation worked. Desktop and mobile screenshots visually inspected.

## Classic selected for publication — 1 December 2026

Fırat selected Classic and explicitly requested replacing the public website.
Promoted its spacing and focus styling to `index.html`, omitted the comparison
bar, and updated the footer date. The approved content is otherwise unchanged.
The production build now contains only `dist/index.html`; Vite excludes the
old public assets and comparison pages. The comparisons remain reproducible
locally with `npm run variants`.

Verified on the Dell: lint, ten tests, build, and Chrome at 320, 390 and 1440px
with scripts disabled. The dedicated profile endpoint was closed, so the final
layout check used isolated headless Chrome. No dependency versions changed.

Published and verified on 1 December 2026:

- URL: https://fyalcin.github.io/
- Release commit: `e683902276c836ee5dc62218ebe8affe152a81df`.
- [GitHub Actions run](https://github.com/fyalcin/fyalcin.github.io/actions/runs/46610864271): build and deployment succeeded.
- Both the normal URL and a release-specific URL returned HTTP 200 and matched
  the local Classic artifact byte-for-byte. `/versions/` returned HTTP 404.
- No remaining work for this publication. The old source/tests remain in the
  repository; the previous favicon edit is preserved locally and is not deployed.
