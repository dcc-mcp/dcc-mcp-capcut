# Host boundary

Read this before calling any `capcut-*` skill. It defines what this adapter may
touch, what it may never touch, and which component owns the CapCut host API.

## The adapter is an external bridge, not an embedded plugin

CapCut Desktop has no stable public Python API. The adapter therefore runs
out-of-process as an **external-bridge adapter** (`instance_type=gui`):

```text
MCP client -> dcc-mcp-capcut (typed tools) -> loopback bridge -> bundled panel -> CapCut host API
```

- Typed skills enqueue one action; they never execute host code themselves.
- The bundled panel (`dcc_mcp_capcut/capcut_panel`) is **the only component
  allowed to invoke CapCut host APIs**, through `window.CapCut.dispatch(action,
  params)`. See the panel's `HOST_API.md` for the contract it must satisfy.
- No MCP tool exposes raw script execution, an arbitrary shell, or a generic
  computer-automation fallback.

## Host platforms

Host binding is dispatched through a platform provider, not hard-coded Windows
paths. Windows and macOS are supported; **Linux is explicitly unsupported**
because ByteDance publishes no official desktop client for it, and the doctor
says so with a reason instead of reporting an empty "not installed".

| Platform | Discovery | Doctor `capcut_executable` |
| --- | --- | --- |
| Windows | `CapCut.exe` / `JianyingPro.exe` install roots | `ok` / `fail` |
| macOS | `CapCut.app` / `JianyingPro.app` bundles plus their `Info.plist` version | `ok` / `fail` |
| Linux | none | `skip`, reported as `unsupported` |

macOS window binding additionally needs **Accessibility permission** for the
controlling app. That is a user-side grant: the adapter reports the requirement
and never requests, grants or bypasses it. See `host-platforms.md` for the full
matrix.

## Consent and side effects

- `install_capcut`, `auto_setup_capcut`, and `configure_environment` require a
  `grant_id` and forward requests to the host. Current Core removed the former
  `ui_control__system_operation` route; no supported installer integration is
  supplied by this package. A future host integration must be consent-gated;
  a non-empty `grant_id` alone does not verify consent. The adapter never shells
  out to an installer, edits the registry, or silently installs software.
- `verify_installation` checks installed-path detection, positive PID/HWND
  values, bridge health and a recent poller. These do not prove window
  ownership or that the poller is running inside CapCut; a successful host
  action is needed to establish the latter.
- Read-only tools (`detect_installation`, `verify_installation`,
  `inspect_project`, `list_media`, `list_timelines`, `get_export_status`,
  `describe_qt_host`, `inspect_qt_objects`, `export_otio`) install, write and
  mutate nothing.

## Exact-window binding

The adapter binds **one** visible, restored (non-minimized) CapCut main window.
PID and HWND must be supplied together and must be positive; ambiguity is
rejected rather than resolved by guessing.

| Variable | Set by | Meaning |
| --- | --- | --- |
| `DCC_MCP_CAPCUT_PID` | the adapter from the binding | exact CapCut process id |
| `DCC_MCP_CAPCUT_WINDOW_HANDLE` | the adapter from the binding | exact CapCut main-window handle |
| `DCC_MCP_UI_CONTROL_PROCESS_ID` | the adapter | same PID for project-owned UI control |
| `DCC_MCP_UI_CONTROL_WINDOW_HANDLE` | the adapter | same HWND for project-owned UI control |
| `DCC_MCP_CAPCUT_WINDOW_TITLE` | operator (default `CapCut`) | window title to match |

Window discovery uses `dcc-cua list`, the project-owned, read-only inventory
CLI. UI verification must go through the project-owned `dcc-cua` / `ui-control`
route with the exact PID and HWND; never substitute a generic computer-use
provider.

For input delivery there is a second, last-resort route: `dcc_mcp_capcut.cua`
drives one typed action as `binding -> pixel snapshot -> coordinate input ->
verify`. It exists because CapCut renders as a single opaque QML canvas with no
accessibility provider, and it is available only on an interactive Windows or
macOS desktop. See `pixel-execution.md` for what it can prove and what it
refuses.

## Bridge contract

| Variable | Default | Meaning |
| --- | --- | --- |
| `DCC_MCP_CAPCUT_BRIDGE_PORT` | `47410` | loopback port of the broker |
| `DCC_MCP_CAPCUT_BRIDGE_URL` | `http://127.0.0.1:47410` | base URL; `/call`, `/next`, `/result`, `/health` |
| `DCC_MCP_CAPCUT_BRIDGE_TOKEN` | `dev-token` | shared secret sent as `X-DCC-MCP-Token` |

- The broker listens on `127.0.0.1` only and rejects requests without a matching
  token.
- `GET /health` reports broker health and `panel_connected`. The panel lease is
  35 s: a panel that has not polled `/next` within that window counts as
  disconnected even while the broker is up.
- A submitted action waits 30 s for the panel to drain and post a result. Past
  that, the caller gets `CapCut bridge did not respond; open the bundled panel`.
- Set `DCC_MCP_CAPCUT_BRIDGE_TOKEN` to a per-user secret for anything beyond
  local development. `dcc-mcp-capcut-doctor` warns on the default token.

## Runtime bundle

`dcc-mcp-capcut-runtime` starts through the separately verified shared
`dcc-mcp-runtime` bundle and refuses to start when it is missing, when its
CapCut manifest is stale, or when handshake metadata is absent. The plain
`dcc-mcp-capcut` entry point does not require the bundle.

## What installing a skill does not grant

- No access to CapCut source, a CapCut SDK, or any CapCut license. CapCut is a
  closed-source run-time dependency and is **not** redistributed here.
- No access to the `dcc-mcp-core` repository or its internals; only the
  published PyPI package is a dependency.
- No right to install software, mutate the host, or act on a window that was not
  explicitly bound.

## See also

- `host-platforms.md` — the per-platform support matrix and provider contract.
- `pixel-execution.md` — the last-resort pixel route and its limits.
- `dependencies-and-notices.md` — third-party licenses and redistribution facts.
- `export-and-verification.md` — the post-operation readback contract.
- `troubleshooting.md` — symptom to cause to remediation.
