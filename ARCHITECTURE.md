# Architecture — fyalcin.github.io

Updated 1 December 2026 on `firat-Precision-T1700` (Dell).

## Selected page

Fırat chose Classic on 1 December 2026 and requested publication. `index.html`
is the whole site: default serif text, ordinary headings, lists and blue links,
750px reading width, 32px vertical margins, 20px horizontal padding and 1.5 line
spacing. Keyboard focus is visible. The final page has no comparison navigation,
scripts, external stylesheets, fonts or images. It can be hosted as a single file.

Content is the approved introduction, research summary, three papers, surfflow
and polflow, background and academic contact. The PhD remains in progress;
collaborators' contributions are explicitly credited. Content was checked against
Career Hub's approved career record during the November preview, and was not
changed during promotion to the final design.

## Build and tests

`npm run build` uses Vite to produce only `dist/index.html`. `publicDir: false`
in `vite.config.js` prevents old artwork or alternative designs from entering
the production artifact. No runtime JavaScript bundle is emitted.

`npm run lint && npm run test && npm run build` is the required verification.
The original seven React tests remain enabled, alongside three checks for the
actual static page. Existing dependencies and React sources remain available as
reference; removing them is separate work and would require preserving or
agreeing changes to the original tests.

On 1 December 2026 all ten tests, lint and build passed. Installed Chrome
checked 320, 390 and 1440px with script execution disabled: no overflow, correct
content and default serif typography. QA artifacts in `/tmp/` are disposable.
The dedicated application Chrome endpoint was stale (connection refused), so
verification used isolated headless Chrome without changing that profile.

## Earlier comparisons

`scripts/generate-variants.mjs` can regenerate Classic, Blue, Paper and Sidebar
plus a comparison gallery with `npm run variants`. Outputs in `public/versions/`
are ignored local references; neither they nor the generator run in the default
production build. The variant previews are historical and still carry their
review navigation. Use `index.html` for the actual published page.

## Publication

The existing `.github/workflows/deploy.yml` runs `npm ci`, lint, tests and build,
then uploads only `dist/` and deploys it to https://fyalcin.github.io/ on pushes
to main/master or manual dispatch. The tracked lockfile matches package.json;
no dependency versions changed for this release. GitHub Pages uses Actions,
not a branch-based copy. Publish only when Fırat explicitly requests it.

Published on 1 December 2026 from commit
`e683902276c836ee5dc62218ebe8affe152a81df`.
[GitHub Actions run 46610864271](https://github.com/fyalcin/fyalcin.github.io/actions/runs/46610864271)
succeeded. Both the normal public URL and a release-specific URL returned HTTP
200 with bytes identical to the local artifact. `/versions/` returned HTTP 404,
confirming comparisons were excluded. Artifact SHA-256:
`8fe193fe50570ac551c64c120ea29befae33deff90b0f616bee0c5850e1a5f4b`.

## Local preview

`fyalcin-preview.service` serves `dist/` on http://100.74.102.40:8096/.
It is a transient systemd user unit and does not return after a host reboot.
The local preview now serves the same Classic build; `/versions/` is excluded.
Use `npm run dev` for local edits and rebuild for the background preview.
