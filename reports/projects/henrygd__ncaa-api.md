# henrygd/ncaa-api

The scan reported no problems. 15 of the 29 checks stayed open.

| | |
|---|---|
| Project | [henrygd/ncaa-api](https://github.com/henrygd/ncaa-api) |
| Commit | [`9a2eade`](https://github.com/henrygd/ncaa-api/tree/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [henrygd__ncaa-api.csv](henrygd__ncaa-api.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [src/index.ts:67](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L67) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [src/index.ts:419](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L419) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/schema.ts:10](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/schema.ts#L10) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/schema.ts:14](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/schema.ts#L14) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-008` | [src/index.ts:67](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L67) | Unresolved argument of valibot#pipe |
| 6 | `VALIBOT-008` | [src/index.ts:419](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L419) | Unresolved argument of valibot#pipe |
| 7 | `VALIBOT-008` | [src/schema.ts:10](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/schema.ts#L10) | Unresolved argument of valibot#pipe |
| 8 | `VALIBOT-008` | [src/schema.ts:14](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/schema.ts#L14) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-011` | [src/schema.ts:6](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/schema.ts#L6) | Unresolved argument of valibot#picklist |
| 10 | `VALIBOT-011` | [src/schema.ts:8](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/schema.ts#L8) | Unresolved argument of valibot#picklist |
| 11 | `VALIBOT-015` | [src/index.ts:67](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L67) | Cannot verify valibot#optional ~run |
| 12 | `VALIBOT-015` | [src/index.ts:93](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L93) | Cannot verify valibot#optional ~run |
| 13 | `VALIBOT-015` | [src/index.ts:419](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L419) | Cannot verify valibot#optional ~run |
| 14 | `VALIBOT-015` | [src/index.ts:583](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L583) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [src/index.ts:644](https://github.com/henrygd/ncaa-api/blob/9a2eade3d46bfc2d3023944ad87dd18a2b6794b6/src/index.ts#L644) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.3.1 | 0 | 13 | 15 | 0 |
| `elysia` | 1.4.16 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **13** | **15** | **1** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 4 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 4 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 3 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 5 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@elysiajs/openapi`, `@henrygd/semaphore`, `@types/bun`, `expiry-map`, `linkedom`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/henrygd/ncaa-api.git
cd ncaa-api
git checkout 9a2eade3d46bfc2d3023944ad87dd18a2b6794b6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
