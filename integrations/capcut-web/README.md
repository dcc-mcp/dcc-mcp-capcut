# YSL CapCut Web Bridge

A local Chrome extension prototype that operates visible CapCut Web controls. It does not use CapCut private APIs.

## v0.3.0 — approved multi-step UI workflows

Capabilities:
- Inspect visible buttons, inputs, textareas, selects, and their labels/options.
- Preview a JSON workflow before execution.
- Run up to 8 approved steps in order; stop immediately when a step fails.
- Supported operations: exact-label button click, exact-label text fill, exact-label dropdown selection, and scroll a visible labelled control into view.
- Ambiguous or missing targets fail safely.
- Blocks click actions whose labels suggest deletion, publishing, export/download, sharing, payment, submission, replacement, or other consequential actions.

Example:
```json
{
  "steps": [
    { "type": "click", "label": "Add text" },
    { "type": "fill", "label": "Enter text", "value": "YSL ENT" }
  ]
}
```

Dropdown example:
```json
{ "type": "select", "label": "Font", "value": "Arial" }
```

## Install and run

1. Use desktop Google Chrome.
2. Open `chrome://extensions`.
3. Enable Developer mode.
4. Choose **Load unpacked** and select this folder.
5. Open CapCut Web and click the extension icon.
6. Choose **Inspect CapCut tab** and copy exact visible labels from the results.
7. Prepare a workflow, preview it, then approve it.

## Important boundaries

- This is a working local browser-control prototype, not a completed ChatGPT connector.
- Standard Chrome on Android cannot load unpacked desktop extensions.
- It cannot directly import local files (browser file-picker security), export/download, publish, share, pay, or access private CapCut APIs.
- It does not yet provide reliable timeline track editing, clip trimming, transitions, auto-captions, rendering, or media upload. Those need CapCut-specific UI discovery and live tests against the current editor.
- No remote server, credentials, project media, or account data are sent anywhere.
- CapCut may change its DOM and labels; unsupported or ambiguous actions stop safely.
- Every workflow is initiated by the user in the extension popup and requires a separate approval click.

## Next engineering stage

Live-test against a disposable CapCut project, map verified controls, then implement purpose-built timeline, captions, and media workflows. ChatGPT command relay requires a separate authenticated local/hosted connector; this extension alone cannot make ChatGPT directly control the browser.
