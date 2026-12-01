# AGENTS.md — Master Template (portable persistence protocol)

## What this repo is

Firat Yalcin's personal website (fyalcin.github.io). The selected Classic page
is one self-contained HTML file, `index.html`, with a short inline style.
Vite builds only that page: `publicDir: false` excludes old artwork and design
comparisons from production. The old React source and tests remain as reference.
Verification is `npm run lint && npm run test && npm run build`.

For design comparisons, `npm run variants` generates ignored local files in
`public/versions/` from `scripts/generate-variants.mjs`; production does not use them.

## Read the state first (every session, before anything else)

1. `STATUS.md` — where the last session stopped (In flight / Next actions /
   Blocked by). **If it does not exist, run BOOTSTRAP below before working.**
2. `ARCHITECTURE.md` — the deep current-state doc (topology, how things work,
   commands, conventions). Replaceable by design: agents edit it in place; it
   is never treated as precious history.
3. `sessions_history/*.md` — one short narrative per session (newest file =
   most recent session). If you find changes newer than the newest file, a
   previous session forgot its ritual — backfill a summary for that span first.
4. `CHANGELOG.md` — append-only, one terse line per logical change.

## BOOTSTRAP (run once, only if `STATUS.md` is missing)

1. **Analyze the repo end-to-end** before writing anything: structure, entry
   points, build/run/test commands, conventions, in-flight work (uncommitted
   changes, TODOs), existing docs.
2. **Write the truth doc**: `ARCHITECTURE.md` describing the current state —
   module map, data flow, commands, conventions, open questions. If the repo
   has no user-facing README, `README.md` may serve this role instead; pick
   one and name it in this file's "Read the state" section.
3. **Create `STATUS.md`** with sections: In flight / Next actions / Blocked by.
4. **Create `CHANGELOG.md`** with a header stating the rules: append-only, one
   line per logical change (date + what + why), log failed attempts with their
   blocking conditions, never rewrite or reorder; corrections are new entries.
5. **Create `sessions_history/`** and write the bootstrap session's summary
   into it (Goal / What happened / Decisions / Left behind; ≤60 lines).
6. **Create `HANDOFF_PROMPT.md`**: a paste-able first message for harnesses
   that do not auto-load AGENTS.md (point it at this file, STATUS.md, and
   ARCHITECTURE.md; demand a 3–4 sentence understanding check before work).
7. **Pre-commit hook (if any test/lint command exists)**: write
   `scripts/hooks/pre-commit` that runs the suite and blocks the commit on
   failure; install it (`cp scripts/hooks/pre-commit .git/hooks/pre-commit`;
   `chmod +x`). If no suite exists, skip and record that in STATUS.md.
8. **Commit + tag**: `git add -A && git commit -m "bootstrap: persistence
   layer" && git tag session-$(date +%F-%H%M)`.

## Hard rules (universal — keep all; add repo-specific ones below)

- Never expose, print, or commit secrets (`.env`, keys, tokens).
- Never rewrite or reorder existing `CHANGELOG.md` or `sessions_history/`
  entries; corrections are new entries.
- Never modify files marked as user-owned/hand-written without explicit user
  approval. - [NONE — no files are protected yet; add user-owned/hand-written files here
  when they appear.]
- Session-boundary commits (see ritual below) are expected; pushes only when
  the user explicitly asks.
- - Repo-specific: verification command is
  `npm run lint && npm run test && npm run build` (Vitest + RTL suite in
  `src/__tests__/`; do not delete or bypass tests without asking). Deploys
  happen automatically on push to `main` — pushes only when the user
  explicitly asks, because a push is a production deploy. Edit current page
  content in `index.html`; `src/components/*.jsx` belongs to the previous design.

## Maintenance protocol — every agent, every session

**At session start:** read `STATUS.md`, then `ARCHITECTURE.md` if your task
touches the code. Check for unrecorded sessions (newest changelog entry vs.
newest sessions_history file) and backfill any uncovered span first.

**While working:** for every logical change (code, config, prompts, tests,
directory layout):

1. Update `ARCHITECTURE.md` **in place** so it describes the new current state.
2. Append one terse line to `CHANGELOG.md` — per logical change, not per
   session. Group trivial micro-changes toward one goal into a single line.
   **Log failed attempts too; always record the blocking condition** so later
   agents can check whether it still holds instead of treating "failed" as
   permanent. When your change removes a known limitation, skim the changelog
   for failures naming it and flag the newly unblocked attempt to the user.
3. Run the repo's verification command
   (`npm run lint && npm run test && npm run build`) and confirm green
   before declaring anything done.
4. If this file itself becomes stale, update it.

**At session end** — the agent has no exit signal, so treat any of these
observable events as the trigger: the user says they are done / wrapping up /
leaving; the user asks to save, commit, or switch tools/harnesses/models; a
milestone completes and the user signals stopping. **If running low on
context**: never unilaterally wrap up on that fact alone — at a natural pause,
say so and ask once: "Context is running low — wrap up now, or continue?"
When a natural pause occurs with no signal at all, you may ask once: "Wrap up
— summary + commit?" Only a user yes starts the steps; anything else means
continue as normal. The steps, in order:

1. Update `STATUS.md` (In flight / Next actions / Blocked by).
2. Write a ≤60-line summary to `sessions_history/YYYY-MM-DD-<short-slug>.md`
   (Goal / What happened / Decisions / Left behind). Skip only if nothing
   changed since the last recorded summary.
3. Run `npm run lint && npm run test && npm run build`; if green:

```bash
git add -A && git commit -m "session: <one-liner>" && git tag session-$(date +%F-%H%M)
```

The pre-commit hook (if installed) blocks commits while the suite is red —
that is it doing its job; fix, don't bypass.

## Why this exists (the layers)

| Layer | File(s) | Role |
|---|---|---|
| Entry | this file (+ `HANDOFF_PROMPT.md` for non-loading harnesses) | rules, protocol, topology pointers |
| State | `STATUS.md` | where the last session stopped |
| Narrative | `sessions_history/` | human-readable session log |
| Timeline | `CHANGELOG.md` | append-only logical-change log |
| Truth | `ARCHITECTURE.md` | deep current-state doc, edited in place |
| Enforcement | pre-commit hook (+ doc-liveness tests if the repo grows them) | red suites block commits |
| Durability | git commit + `session-*` tags | progress survives harness/model switches |

The workflow this buys: open repo in any harness → agent reads this file →
STATUS.md → works → ends by updating every layer and committing. Nothing
lives only in an agent's head; switching models or tools mid-project loses
nothing.
