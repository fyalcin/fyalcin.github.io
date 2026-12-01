# Session 16.11.2026 — simple HTML preview

## Goal

Replace the React portfolio with a minimalist scientist's personal HTML page
and host a private preview on the Dell's Tailscale address.

## What happened

- Built a styled academic page; Fırat requested something much simpler.
- Replaced it with one self-contained HTML file, default serif typography,
  plain headings, lists and links, and a few spacing rules.
- Checked biography and credits against Career Hub's approved record.
- Kept the old React implementation and its seven tests. Added three tests
  for the actual HTML entry point. Lint, ten tests and build passed.
- Checked the final page in Chrome at 320, 390 and 1440px without JavaScript.
- Hosted `dist/` at http://100.74.102.40:8096/ using a transient systemd
  user service. Public GitHub Pages unchanged; edits remained local.

## Decisions

- Prefer basic HTML to the first styled preview.
- Keep the PhD marked in progress and software credits explicit.
- Publication requires an explicit request because pushing deploys the site.

## Left behind

- Preview remains available through `fyalcin-preview.service` until stopped
  or the host reboots. Source and details are in STATUS and ARCHITECTURE.
- This summary backfills the recorded 16.11.2026 work on 18.11.2026.
