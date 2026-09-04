# Session 2026-09-05 — calmer CCA texture

## Goal

Respond to visual feedback that the canonical cyclic-automaton spiral maze
was technically correct but too dominant for the portfolio hero.

## What happened

- Compared static CCA renders for muted spirals, ghost spirals, and calmer
  churning regimes.
- Reverted the live hero to the previously preferred R=2/T=1 regime:
  3px cells, seeded target waves, and the original 70-tick warm-up.
- Matched `public/og-image.png` to the same rule and added `OG_*` preview
  controls to `scripts/generate-og-image.mjs`.
- Documented the deliberate tradeoff: this remains a real calculated CCA,
  but the chosen parameter regime prioritizes a quiet fine-grain texture over
  visible spiral formation.
- Ran lint, 7/7 tests, and build successfully.
- Committed and pushed the follow-up to `main`; GitHub Pages deployment is
  triggered automatically.

## Decisions

- Keep the canonical spiral implementation documented in history, but use
  the calmer churning regime for the live website.
- Do not add Tribosurf; keep PhD copy as ongoing/expected 2026.

## Left behind

- Future visual tuning can use `CELL`, `RADIUS`, `TICK_MS`, and warm-up
  constants in `CellularCanvas.jsx`, or the `OG_*` generator environment
  knobs for static previews.
