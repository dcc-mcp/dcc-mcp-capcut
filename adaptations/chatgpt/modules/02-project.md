# Project lifecycle

**Upstream capability:** `capcut-project`

## Purpose

Handle project creation/opening, project metadata, canvas dimensions, frame rate, and project settings. Confirm whether the user wants a new project or an existing project before any destructive lifecycle operation. Preserve an existing project unless replacement is explicitly authorized.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Before host action: verify host readiness, target project identity, dimensions, fps, save location, and whether a project is already open. After action: read back project identity and settings; report what was verified.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
