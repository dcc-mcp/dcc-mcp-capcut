# Native diagnostics

**Upstream capability:** `capcut-native`

## Purpose

Use the optional read-only Qt metadata probe for diagnostics when the host PID is already bound. This is not a general editing interface and does not replace the authenticated bridge or CapCut-side panel.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Collect only relevant, non-secret diagnostic facts. Never expose bridge tokens, credentials, or private paths unnecessarily. A healthy probe confirms metadata visibility, not that editing or export works.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
