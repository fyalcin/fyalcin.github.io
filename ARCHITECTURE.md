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
| Styling | single `src/index.css` | CSS custom properties (light theme), Google Fonts (DM Sans, DM Mono, Space Grotesk), no Tailwind |
| Lint | ESLint 10 flat config | `eslint.config.js`; react-hooks + react-refresh plugins |

## Topology / data flow

```
index.html  (meta tags, og tags, #root)
  └─ src/main.jsx         StrictMode + createRoot
       └─ src/App.jsx     scroll-spy (IntersectionObserver over section[id],
                          rootMargin -35%/-55%) → activeSection state
            ├─ Sidebar    fixed left nav; active link from activeSection
            ├─ main-content (in DOM order = page order)
            │   ├─ Hero
            │   ├─ About          (section#about)
            │   ├─ Projects       (section#projects)
            │   ├─ Publications   (section#publications)
            │   ├─ Experience     (section#experience)
            │   └─ site-footer
            └─ back-to-top button (smooth scroll)
```

- All copy/data (projects, papers, jobs) is inline in the component files.
  Edit the array in the component to change content — there is no data layer.
- Section ids are load-bearing: `Sidebar.jsx` nav hrefs and App's observer
  target `section[id]`; keep ids in sync when adding a section.
- `App.jsx` also tracks "Back to top" button and footer year.

## Commands

| Purpose | Command |
|---|---|
| Dev server | `npm run dev` |
| Verify (lint + production build) | `npm run lint && npm run build` |
| Serve production build locally | `npm run preview` |

There is **no test suite**; verification is lint + a successful build. The
pre-commit hook (`scripts/hooks/pre-commit`, installed in `.git/hooks/`) runs
exactly that.

## Deployment

`.github/workflows/deploy.yml` — on push to `main`/`master` (or manual
dispatch): `npm ci` → `npm run lint` → `npm run build` → upload `dist/` →
`actions/deploy-pages@v4`. GitHub Pages serves from the Actions deployment
(artifact), not from a branch. Node 20 in CI. Concurrency group `pages`
cancels in-progress runs.

## Conventions

- Components: arrow-function `const X = () => …`, default export at bottom,
  one component per file in `src/components/`.
- Content arrays inline at the top of the component; tags as string arrays.
- Semicolon + single-quote style in components; `main.jsx` uses the
  scaffold's no-semicolon style (harmless inconsistency, linter passes).
- Colors/fonts via CSS variables in `:root` (`src/index.css`); add new visual
  tokens there, don't hardcode hex in components.
- `github-links.md` is a scratch list of the author's GitHub repos
  (tribosurf, surfflow, polflow); only surfflow + polflow currently appear in
  Projects.

## Known issues / open questions

- `npm audit` reports 2 vulnerabilities (1 moderate, 1 high) in the dev
  dependency tree as of bootstrap (2026-09-04); not blocking deploys, worth a
  `npm audit fix` pass.
- No 404.html for GitHub Pages; SPA is single-route so low priority.
- og:image is not set in `index.html` meta tags.
