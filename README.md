# Fırat Yalçın — personal website

A simple scientist's personal page with research interests, publications,
software and contact details. Classic was selected on 1 December 2026.

All content and a few lines of CSS are in `index.html`. The page uses standard
browser typography and needs no JavaScript, external fonts or other assets.
To host it, copy that file to any static web server.

```sh
npm ci
npm run dev
npm run lint && npm run test && npm run build
```

The production build contains only `dist/index.html`. GitHub Actions deploys
it to https://fyalcin.github.io/ after a push to main; publish only when asked.

The old React source and its tests remain in `src/` as reference. Four earlier
comparisons can be regenerated locally with `npm run variants`; they are not
included in the public build. See `ARCHITECTURE.md` for deployment details.
