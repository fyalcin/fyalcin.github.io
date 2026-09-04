# STATUS

## In flight

- CCA visual retune (2026-09-04, post-push follow-up): live hero reverted to
  the calmer R=2/T=1 churning texture with 3px cells, seeded waves, and the
  original warm-up; og image matched to the same regime. Verified green
  and pushed to `main`; deploy runs automatically.

## Next actions

- If taste differs after deployment, adjust the CCA knobs. `CELL`/`RADIUS`/
  `TICK_MS`/warm-up counts live in
  `CellularCanvas.jsx`; `OG_*` preview knobs in
  `scripts/generate-og-image.mjs`.

## Blocked by

- Nothing.
