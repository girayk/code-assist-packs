# JuerGenie/valiload

The scan reported no problems. 5 of the 5 checks stayed open.

| | |
|---|---|
| Project | [JuerGenie/valiload](https://github.com/JuerGenie/valiload), "A simple and lightweight library for overloading functions in TypeScript." |
| Commit | [`5764929`](https://github.com/JuerGenie/valiload/tree/5764929c51e1b50437cdbf9379e5b09c535449e0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JuerGenie__valiload.csv](JuerGenie__valiload.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/Valiload.ts:29](https://github.com/JuerGenie/valiload/blob/5764929c51e1b50437cdbf9379e5b09c535449e0/src/Valiload.ts#L29) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-015` | [src/Overload.ts:13](https://github.com/JuerGenie/valiload/blob/5764929c51e1b50437cdbf9379e5b09c535449e0/src/Overload.ts#L13) | Cannot verify valibot#array ~run |
| 3 | `VALIBOT-015` | [src/Overload.ts:13](https://github.com/JuerGenie/valiload/blob/5764929c51e1b50437cdbf9379e5b09c535449e0/src/Overload.ts#L13) | Cannot verify valibot#optional ~run |
| 4 | `VALIBOT-015` | [src/Overload.ts:23](https://github.com/JuerGenie/valiload/blob/5764929c51e1b50437cdbf9379e5b09c535449e0/src/Overload.ts#L23) | Cannot verify valibot#array ~run |
| 5 | `VALIBOT-015` | [src/Overload.ts:23](https://github.com/JuerGenie/valiload/blob/5764929c51e1b50437cdbf9379e5b09c535449e0/src/Overload.ts#L23) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.0.0-beta.8 | 0 | 0 | 5 | 0 |
| `vitest` | 2.0.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **5** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 2.0.5 (rules cover 5.x).
- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`tsup`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JuerGenie/valiload.git
cd valiload
git checkout 5764929c51e1b50437cdbf9379e5b09c535449e0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
