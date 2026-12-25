# Armaroth/frontend-MovieRama-Stef_Palaiochoritis

The scan reported no problems. 24 of the 35 checks stayed open.

| | |
|---|---|
| Project | [Armaroth/frontend-MovieRama-Stef_Palaiochoritis](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis), "This is a repository for a "MovieRama" app that was given as an assesment from Workable" |
| Commit | [`81a6c97`](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/tree/81a6c979724bb6dfe860114907c831f3048a054a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 35 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **35** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Armaroth__frontend-MovieRama-Stef_Palaiochoritis.csv](Armaroth__frontend-MovieRama-Stef_Palaiochoritis.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/api/tmdb-api.ts:15](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/tmdb-api.ts#L15) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-006` | [src/api/tmdb-api.ts:31](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/tmdb-api.ts#L31) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [src/api/tmdb-api.ts:50](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/tmdb-api.ts#L50) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-006` | [src/api/tmdb-api.ts:67](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/tmdb-api.ts#L67) | Cannot verify valibot#safeParse ~run |
| 5 | `VALIBOT-007` | [src/api/valibot.ts:3](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L3) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/api/valibot.ts:33](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L33) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-008` | [src/api/valibot.ts:3](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L3) | Unresolved argument of valibot#pipe |
| 8 | `VALIBOT-008` | [src/api/valibot.ts:33](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L33) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-015` | [src/api/valibot.ts:7](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L7) | Cannot verify valibot#optional ~run |
| 10 | `VALIBOT-015` | [src/api/valibot.ts:7](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L7) | Cannot verify valibot#nullable ~run |
| 11 | `VALIBOT-015` | [src/api/valibot.ts:8](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L8) | Cannot verify valibot#array ~run |
| 12 | `VALIBOT-015` | [src/api/valibot.ts:8](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L8) | Cannot verify valibot#optional ~run |
| 13 | `VALIBOT-015` | [src/api/valibot.ts:11](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L11) | Cannot verify valibot#optional ~run |
| 14 | `VALIBOT-015` | [src/api/valibot.ts:11](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L11) | Cannot verify valibot#nullable ~run |
| 15 | `VALIBOT-015` | [src/api/valibot.ts:12](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L12) | Cannot verify valibot#optional ~run |
| 16 | `VALIBOT-015` | [src/api/valibot.ts:13](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L13) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [src/api/valibot.ts:14](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L14) | Cannot verify valibot#optional ~run |
| 18 | `VALIBOT-015` | [src/api/valibot.ts:31](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L31) | Cannot verify valibot#array ~run |
| 19 | `VALIBOT-015` | [src/api/valibot.ts:36](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L36) | Cannot verify valibot#array ~run |
| 20 | `VALIBOT-015` | [src/api/valibot.ts:37](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L37) | Cannot verify valibot#optional ~run |
| 21 | `VALIBOT-015` | [src/api/valibot.ts:39](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L39) | Cannot verify valibot#array ~run |
| 22 | `VALIBOT-015` | [src/api/valibot.ts:40](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L40) | Cannot verify valibot#nullable ~run |
| 23 | `VALIBOT-015` | [src/api/valibot.ts:42](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L42) | Cannot verify valibot#nullable ~run |
| 24 | `VALIBOT-015` | [src/api/valibot.ts:65](https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis/blob/81a6c979724bb6dfe860114907c831f3048a054a/src/api/valibot.ts#L65) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.0.0-beta.8 | 0 | 11 | 24 | 0 |
| `vite` | 6.0.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **11** | **24** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 4 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 16 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 6.0.1 (rules cover 8.x).
- **No rule pack.** 1 dependency has no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Armaroth/frontend-MovieRama-Stef_Palaiochoritis.git
cd frontend-MovieRama-Stef_Palaiochoritis
git checkout 81a6c979724bb6dfe860114907c831f3048a054a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
