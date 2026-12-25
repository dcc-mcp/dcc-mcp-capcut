# Speech recognition

**Upstream capability:** `capcut-asr`

## Purpose

Plan transcription and subtitle generation through an operator-supplied ASR executor. The adapter ships no speech-to-text model. The executor accepts media plus optional language and SRT/JSON format, and returns transcript text or timed segments.

## Operating sequence

1. Restate the requested outcome and identify the target project, media, or deliverable.
2. Check prerequisites and gather only the facts needed for this capability.
3. Produce a plan or dry-run before consequential host actions.
4. Request explicit approval before actions that modify projects, media, settings, exports, or files.
5. Execute only through a genuinely connected and authorized CapCut Desktop bridge; otherwise provide a portable handoff.
6. Read back the result and report verified facts separately from assumptions.

## Preflight and verification

Confirm the executor is configured and its language capability is suitable. Review names, Nigerian English/accent handling, code-switching, punctuation, and timestamps. A successful process exit is not proof the transcript is accurate.

## Status language

Use `DRAFT`, `PREFLIGHTED`, `DRY_RUN`, `SUBMITTED`, `COMPLETED`, and `VERIFIED` precisely. A plan is not an execution; submission is not completion; completion is not verification.

## Capability boundary

This document guides ChatGPT's planning and handoff. It does not itself install CapCut, load the CapCut-side panel, create a local bridge, grant access to the user's computer, or execute a CapCut action.
