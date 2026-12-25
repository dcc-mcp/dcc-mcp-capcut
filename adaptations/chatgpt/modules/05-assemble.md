# Canonical plan assembly

**Upstream capability:** `capcut-assemble`

## Purpose

Convert a validated canonical edit plan plus a media directory into an ordered CapCut assembly action script. Prefer dry-run first. The canonical schema is dcc-mcp-capcut/edit-plan/v1; see ../../../../docs/edit-plan.md for authoritative field definitions and validation rules.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Validate all media and subtitle paths before the first dispatch. Confirm target project and media directory. Assembly may import media, create timeline, add clips, apply supported audio settings, import subtitles or add captions, and save. Export only when explicitly requested.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
