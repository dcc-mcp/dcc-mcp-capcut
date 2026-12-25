# Timeline editing

**Upstream capability:** `capcut-timeline`

## Purpose

Translate the approved edit into tracks, clip placements, trims, gaps, transitions, and timing. Use integer frames at the project fps for the canonical plan. Clips on one track must be ordered and non-overlapping; overlays belong on separate tracks. Preserve deliberate gaps and cross-track overlap.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Check source bounds, timeline bounds, track order, fps conversion, and media availability. After editing, read back clip positions and durations; do not claim frame-accurate completion without host readback.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
