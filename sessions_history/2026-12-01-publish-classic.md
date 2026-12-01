# Session 1 December 2026 — publish Classic

## Goal

Replace the public website with the selected Classic HTML design.

## What happened

- User explicitly selected Classic and authorized replacement of the public site.
- Kept the approved content; adopted Classic spacing and removed review controls.
- Restricted the production build to one HTML file, excluding alternatives.
- Preserved earlier comparisons locally and the original React tests in source.
- Lint, ten tests and build passed; Chrome checked three screen widths.
- Release is prepared; publication and live verification are pending.

## Decisions

- index.html is the actual site; alternatives are historical local references.
- No dependency cleanup or content revision is included in this publication.

## Left behind

- Complete push and GitHub Actions verification, then record the live result.
