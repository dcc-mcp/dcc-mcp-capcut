# Setup and host readiness

**Upstream capability:** `capcut-setup`

## Purpose

Prepare CapCut Desktop, identify the supported host, configure the authenticated localhost bridge and CapCut-side panel, then prove readiness. This is a gated prerequisite for host-driving modules. Never install, inject, bind, or alter host configuration without explicit user approval. Ask the operator to perform any UI consent step; do not imply a bridge exists merely because files are present.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Readiness evidence to capture: OS, CapCut version, bridge endpoint status (never its token), panel handshake status, bound project/window identity, and doctor diagnostics. If the panel is absent, stop host actions and explain that queued bridge calls will not complete.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
