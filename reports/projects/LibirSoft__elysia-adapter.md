# LibirSoft/elysia-adapter

The scan reported no problems. 4 of the 78 checks stayed open.

| | |
|---|---|
| Project | [LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter), "Elysia server and websocket adapter for Asenajs" |
| Commit | [`6132110`](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 90 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 78 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 70 | The rule does not concern this place or the installed version |
| **Total** | **78** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LibirSoft__elysia-adapter.csv](LibirSoft__elysia-adapter.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ELYSIA-002` | [lib/stream/sse.ts:18](https://github.com/LibirSoft/elysia-adapter/blob/613211030d609717f52cd56cd94eaba76e61c40f/lib/stream/sse.ts#L18) | Cannot verify elysia#sse retry |
| 2 | `ELYSIA-002` | [test/unit/elysia/stream.test.ts:66](https://github.com/LibirSoft/elysia-adapter/blob/613211030d609717f52cd56cd94eaba76e61c40f/test/unit/elysia/stream.test.ts#L66) | Cannot verify elysia#sse retry |
| 3 | `ELYSIA-003` | [lib/ElysiaContextWrapper.ts:157](https://github.com/LibirSoft/elysia-adapter/blob/613211030d609717f52cd56cd94eaba76e61c40f/lib/ElysiaContextWrapper.ts#L157) | A condition decides whether elysia/utils#signCookie runs |
| 4 | `ELYSIA-003` | [test/unit/context/context.test.ts:196](https://github.com/LibirSoft/elysia-adapter/blob/613211030d609717f52cd56cd94eaba76e61c40f/test/unit/context/context.test.ts#L196) | Unresolved argument of elysia/utils#signCookie |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.4.32 | 0 | 4 | 4 | 70 |
| **Total** | | **0** | **4** | **4** | **70** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-002`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276) | 0 | 2 | 2 | 0 |
| [`ELYSIA-003`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710) | 0 | 2 | 2 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 70 |

</details>

## Not covered

- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asenajs/adapter-conformance`, `@asenajs/asena`, `@types/bun`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LibirSoft/elysia-adapter.git
cd elysia-adapter
git checkout 613211030d609717f52cd56cd94eaba76e61c40f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
