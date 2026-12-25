# maizoro87/MCP-Debugger-Browserless

The scan reported no problems. 1 of the 41 checks stayed open.

| | |
|---|---|
| Project | [maizoro87/MCP-Debugger-Browserless](https://github.com/maizoro87/MCP-Debugger-Browserless), "HTTP wrapper for Playwright browser automation - Railway deployable" |
| Commit | [`946395e`](https://github.com/maizoro87/MCP-Debugger-Browserless/tree/946395e18a1c7d4552803fd810b13f177a70d34a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 41 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 35 | The rule does not concern this place or the installed version |
| **Total** | **41** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [maizoro87__MCP-Debugger-Browserless.csv](maizoro87__MCP-Debugger-Browserless.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PLAYWRIGHT-007` | [src/session/manager.ts:109](https://github.com/maizoro87/MCP-Debugger-Browserless/blob/946395e18a1c7d4552803fd810b13f177a70d34a/src/session/manager.ts#L109) | A condition decides whether playwright#chromium.launch runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.2 | 0 | 0 | 0 | 35 |
| `playwright` | 1.55.0 | 0 | 5 | 1 | 0 |
| **Total** | | **0** | **5** | **1** | **35** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 18 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 12 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 1 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x).
- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/generative-ai`, `@types/express`, `@types/node`, `firebase-admin`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/maizoro87/MCP-Debugger-Browserless.git
cd MCP-Debugger-Browserless
git checkout 946395e18a1c7d4552803fd810b13f177a70d34a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
