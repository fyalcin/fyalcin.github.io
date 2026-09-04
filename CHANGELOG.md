# CHANGELOG

Rules: append-only. One terse line per logical change (date + what + why).
Failed attempts get logged with their blocking condition. Never rewrite or
reorder existing entries; corrections are new entries.

## 2026-09-04

- bootstrap: added persistence layer (STATUS.md, ARCHITECTURE.md, this
  changelog, sessions_history/, HANDOFF_PROMPT.md, pre-commit hook running
  `npm run lint && npm run build`); filled AGENTS.md placeholders. Why:
  durable cross-session state per AGENTS.md protocol.
- bootstrap: ran `npm install` (deps were missing in the clone). Lint + build
  green. Why: verification requires the toolchain.
