# YSL CapCut AI Studio — ChatGPT Adaptation

This folder adapts the DCC Buddy for CapCut workflow for use as a ChatGPT creative-production assistant. It does not replace or modify the original adapter, MCP server, bridge, or CapCut panel.

## What ChatGPT can do without a connected desktop host
- Turn a brief or story into a shot list and editing plan.
- Prepare a canonical edit-plan draft, asset manifest, captions, SRT text, audio cues, and export recommendations.
- Review user-provided footage descriptions, screenshots, and project details.
- Validate plan logic at a planning level and identify missing media or timing conflicts.
- Prepare batch variants for different aspect ratios, languages, and platforms.

## What requires CapCut Desktop and a working integration
- Creating or modifying a native CapCut project.
- Importing media into CapCut, changing its timeline, applying effects in the host, or exporting a video.
- Verifying an actual rendered file.

The upstream adapter uses a local authenticated bridge and a panel running inside CapCut. The upstream README documents that the package includes panel payload but no automatic panel loader; a live desktop host and operator-controlled setup are required. ChatGPT must never claim host actions completed without execution evidence.

## Workflow
1. Brief: collect goal, platform, aspect ratio, target duration, source assets, language, and style.
2. Storyboard: create ordered shots with purpose, framing, action, dialogue, and duration.
3. Edit plan: draft media references, timeline tracks, trims, captions, audio, transitions, and export profile.
4. Preflight: check referenced assets, time ranges, track overlaps, captions, safe areas, and export destination.
5. Handoff: deliver the plan and asset manifest for a compatible executor or desktop operator.
6. Verification: only mark complete after a host/export receipt confirms the output path, existence, size, duration, and streams where available.

## Modules
See [MASTER_SKILL.md](MASTER_SKILL.md) and [MODULE_MAP.md](MODULE_MAP.md). The 14 focused guides are in [modules/](modules/), covering setup, projects, media, timeline, assembly, batch, text, audio, effects, AI helpers, export, ASR, interchange, and diagnostics.

## Production templates
- [Canonical edit-plan example](templates/edit-plan.example.json) follows `dcc-mcp-capcut/edit-plan/v1`; frame values are integers at the declared fps.
- [Asset manifest example](templates/asset-manifest.example.json) is a ChatGPT handoff format, not an upstream runtime schema.
- [Preflight checklist](templates/preflight-checklist.md) lists the checks required before handoff or execution.

## Safety and integrity
- Keep the upstream source intact; develop this adaptation on its own branch.
- Do not embed bridge tokens, passwords, API keys, or personal credentials in plans or commits.
- Do not install software, inject a panel, bind windows, overwrite projects, or publish content without explicit user approval.
- A generated plan is not an executed edit.
