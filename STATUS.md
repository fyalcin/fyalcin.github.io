# STATUS

Last updated: 1 December 2026, Dell (`firat-Precision-T1700`).

## In flight

- Fırat selected Classic and explicitly requested replacement of the public
  website. Final source: `index.html`, with the Classic spacing and keyboard
  focus styles, no version-switching bar, and an updated date.
- Production is one self-contained HTML page. Vite excludes `public/`, so the
  old artwork and design comparisons do not appear in the deployed artifact.
- Lint, all ten tests and build pass. Installed Chrome verified 320, 390 and
  1440px with scripts disabled: no overflow, three papers, two software links,
  default serif typography. The dedicated profile endpoint was unavailable;
  the check used an isolated headless Chrome instead.
- Release prepared for GitHub Pages at https://fyalcin.github.io/.
  Commit, push, Actions deployment and live verification are the remaining steps.
- Earlier comparisons are retained locally and can be regenerated manually
  with `npm run variants`. The production build does not use them.
- The previous React implementation and its tests remain as reference.

## Next actions

- Complete deployment and verify the live page.

## Blocked by

- Nothing.
