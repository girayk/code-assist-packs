# FrstF4ll/bun-todo-api-frstf4ll

The scan reported no problems. 14 of the 18 checks stayed open.

| | |
|---|---|
| Project | [FrstF4ll/bun-todo-api-frstf4ll](https://github.com/FrstF4ll/bun-todo-api-frstf4ll) |
| Commit | [`3017206`](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/tree/301720673ebcd5fcfacad04ea89bcae9e727c141) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 18 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **18** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FrstF4ll__bun-todo-api-frstf4ll.csv](FrstF4ll__bun-todo-api-frstf4ll.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [valibot.ts:27](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L27) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-007` | [valibot.ts:6](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L6) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [valibot.ts:8](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L8) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [valibot.ts:21](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L21) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [valibot.ts:22](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L22) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-008` | [valibot.ts:6](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L6) | Unresolved argument of valibot#pipe |
| 7 | `VALIBOT-008` | [valibot.ts:8](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L8) | Unresolved argument of valibot#pipe |
| 8 | `VALIBOT-008` | [valibot.ts:21](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L21) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [valibot.ts:22](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L22) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-009` | [valibot.ts:8](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L8) | Unresolved argument of valibot#regex |
| 11 | `VALIBOT-015` | [valibot.ts:7](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L7) | Cannot verify valibot#nullable ~run |
| 12 | `VALIBOT-015` | [valibot.ts:8](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L8) | Cannot verify valibot#nullable ~run |
| 13 | `VALIBOT-015` | [valibot.ts:9](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L9) | Cannot verify valibot#optional ~run |
| 14 | `VALIBOT-017` | [valibot.ts:22](https://github.com/FrstF4ll/bun-todo-api-frstf4ll/blob/301720673ebcd5fcfacad04ea89bcae9e727c141/valibot.ts#L22) | Cannot verify valibot#partial ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 4 | 14 | 0 |
| **Total** | | **0** | **4** | **14** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 4 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 4 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 3 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 1 dependency has no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bun`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FrstF4ll/bun-todo-api-frstf4ll.git
cd bun-todo-api-frstf4ll
git checkout 301720673ebcd5fcfacad04ea89bcae9e727c141
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
