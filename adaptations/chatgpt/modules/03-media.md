# Media and asset management

**Upstream capability:** `capcut-media`

## Purpose

Plan media import, inventory, relinking, proxy preparation, and bin cleanup. Maintain a manifest with stable asset IDs, relative paths, media type, duration, frame rate, dimensions, audio channels, source/creator, license/permission notes, and intended timeline use. Never invent asset metadata.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Preflight every referenced path; distinguish missing media from media that has not yet been supplied. Do not delete, overwrite, or relink assets without explicit approval. Verify imports by reading back the media bin.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
